// Hook wrapper for the Replit AI Chat integration
// Note: The integration provides routes, but we need client-side hooks to interact with them.
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { type InsertConversation } from "@shared/models/chat";

// Define the API paths based on the integration
const CHAT_API = {
  list: "/api/conversations",
  get: (id: number) => `/api/conversations/${id}`,
  create: "/api/conversations",
  delete: (id: number) => `/api/conversations/${id}`,
  message: (id: number) => `/api/conversations/${id}/messages`,
};

export function useConversations() {
  return useQuery({
    queryKey: [CHAT_API.list],
    queryFn: async () => {
      const res = await fetch(CHAT_API.list, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch conversations");
      return await res.json();
    },
  });
}

export function useConversation(id: number | null) {
  return useQuery({
    queryKey: [CHAT_API.get(id!)],
    enabled: !!id,
    queryFn: async () => {
      const res = await fetch(CHAT_API.get(id!), { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch conversation");
      return await res.json();
    },
    // Poll for new messages every 3 seconds for simple "real-time"
    refetchInterval: 3000, 
  });
}

export function useCreateConversation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { title: string }) => {
      const res = await fetch(CHAT_API.create, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to create conversation");
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [CHAT_API.list] });
    },
  });
}

// NOTE: Sending messages uses SSE in the component directly for streaming responses, 
// so we don't strictly need a mutation hook for sending messages if we want streaming.
// However, a simple mutation is useful for non-streaming contexts.
export function useDeleteConversation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(CHAT_API.delete(id), {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to delete conversation");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [CHAT_API.list] });
    },
  });
}
