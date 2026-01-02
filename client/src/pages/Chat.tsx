import { useState, useRef, useEffect } from "react";
import { useConversations, useConversation, useCreateConversation, useDeleteConversation } from "@/hooks/use-chat";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Plus, Trash2, Bot, User, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function Chat() {
  const [activeId, setActiveId] = useState<number | null>(null);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const { data: conversations, isLoading: loadingList } = useConversations();
  const { data: activeConversation, isLoading: loadingChat } = useConversation(activeId);
  const createMutation = useCreateConversation();
  const deleteMutation = useDeleteConversation();

  const [streamedResponse, setStreamedResponse] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeConversation?.messages, streamedResponse]);

  const handleCreate = () => {
    createMutation.mutate(
      { title: "New Conversation" },
      {
        onSuccess: (newChat) => {
          setActiveId(newChat.id);
        },
      }
    );
  };

  const handleSend = async () => {
    if (!input.trim() || !activeId) return;

    const content = input;
    setInput("");
    setIsStreaming(true);
    setStreamedResponse("");

    try {
      // Direct fetch for streaming support
      const res = await fetch(`/api/conversations/${activeId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      if (!res.ok) throw new Error("Failed to send");

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split("\n\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              try {
                const data = JSON.parse(line.slice(6));
                if (data.content) {
                  setStreamedResponse((prev) => prev + data.content);
                }
                if (data.done) {
                  setIsStreaming(false);
                  setStreamedResponse(""); // Reset as it will be in the refreshed query
                }
              } catch (e) {
                // Ignore parse errors for partial chunks
              }
            }
          }
        }
      }
    } catch (err) {
      console.error(err);
      setIsStreaming(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] md:h-screen bg-background text-foreground">
      {/* Sidebar List */}
      <div className="w-80 border-r border-white/10 flex flex-col bg-card/50 hidden md:flex">
        <div className="p-4 border-b border-white/10 flex justify-between items-center">
          <h2 className="font-display font-bold text-lg">Messages</h2>
          <Button size="sm" variant="ghost" onClick={handleCreate} disabled={createMutation.isPending}>
            <Plus className="w-5 h-5" />
          </Button>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-2 space-y-2">
            {loadingList ? (
              <div className="flex justify-center p-4"><Loader2 className="animate-spin text-muted-foreground" /></div>
            ) : (
              conversations?.map((chat: any) => (
                <div
                  key={chat.id}
                  onClick={() => setActiveId(chat.id)}
                  className={cn(
                    "p-3 rounded-xl cursor-pointer transition-colors group flex justify-between items-center",
                    activeId === chat.id ? "bg-primary/20 border border-primary/20" : "hover:bg-white/5 border border-transparent"
                  )}
                >
                  <div className="truncate">
                    <div className="font-medium truncate">{chat.title}</div>
                    <div className="text-xs text-muted-foreground">{format(new Date(chat.createdAt), "MMM d")}</div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-red-400"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteMutation.mutate(chat.id);
                      if (activeId === chat.id) setActiveId(null);
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-background/50 relative">
        {!activeId ? (
          <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
              <Bot className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-2xl font-display font-bold text-foreground mb-2">Welcome to AI Chat</h3>
            <p>Select a conversation or start a new one.</p>
            <Button onClick={handleCreate} className="mt-6" variant="secondary">Start New Chat</Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
              {loadingChat ? (
                <div className="flex justify-center h-full items-center"><Loader2 className="animate-spin" /></div>
              ) : (
                <>
                  {activeConversation?.messages?.map((msg: any) => (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={msg.id}
                      className={cn(
                        "flex gap-4 max-w-3xl",
                        msg.role === "user" ? "ml-auto flex-row-reverse" : ""
                      )}
                    >
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                        msg.role === "user" ? "bg-primary text-white" : "bg-white/10 text-primary"
                      )}>
                        {msg.role === "user" ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                      </div>
                      <div className={cn(
                        "p-4 rounded-2xl text-sm leading-relaxed",
                        msg.role === "user" ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-card border border-white/10 rounded-tl-none"
                      )}>
                        {msg.content}
                      </div>
                    </motion.div>
                  ))}
                  
                  {/* Streaming Message Placeholder */}
                  {isStreaming && (
                    <div className="flex gap-4 max-w-3xl">
                      <div className="w-8 h-8 rounded-full bg-white/10 text-primary flex items-center justify-center shrink-0">
                        <Bot className="w-5 h-5" />
                      </div>
                      <div className="p-4 rounded-2xl text-sm leading-relaxed bg-card border border-white/10 rounded-tl-none">
                        {streamedResponse || <span className="animate-pulse">Thinking...</span>}
                      </div>
                    </div>
                  )}
                  <div ref={scrollRef} />
                </>
              )}
            </div>

            <div className="p-4 border-t border-white/10 bg-card/30 backdrop-blur-md">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="flex gap-2 max-w-3xl mx-auto"
              >
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message..."
                  className="rounded-full bg-white/5 border-white/10 focus:border-primary px-6"
                  disabled={isStreaming}
                />
                <Button 
                  type="submit" 
                  size="icon" 
                  className="rounded-full shrink-0"
                  disabled={!input.trim() || isStreaming}
                >
                  {isStreaming ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                </Button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
