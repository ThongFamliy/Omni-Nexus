import { useMiniApps } from "@/hooks/use-miniapps";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gamepad2, Calculator, Calendar, Music, ShoppingBag, Globe, Loader2, Maximize2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function MiniApps() {
  const { data: apps, isLoading } = useMiniApps();
  const [activeApp, setActiveApp] = useState<any>(null);

  const getIcon = (category: string) => {
    switch(category?.toLowerCase()) {
      case "game": return Gamepad2;
      case "utility": return Calculator;
      case "productivity": return Calendar;
      case "media": return Music;
      case "shop": return ShoppingBag;
      default: return Globe;
    }
  };

  if (isLoading) {
    return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin w-8 h-8 text-primary" /></div>;
  }

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto min-h-screen">
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Mini App Store</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Chạy ứng dụng tức thì không cần cài đặt.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {apps?.map((app) => {
          const Icon = getIcon(app.category || "");
          return (
            <Card key={app.id} className="hover-elevate overflow-hidden border-white/10 bg-card/50">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">{app.name}</CardTitle>
                  <CardDescription className="line-clamp-1">{app.category}</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {app.description || "Ứng dụng tiện ích cho cuộc sống số."}
                </p>
                <Button 
                  className="w-full rounded-xl" 
                  onClick={() => setActiveApp(app)}
                >
                  Mở ứng dụng
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <AnimatePresence>
        {activeApp && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background flex flex-col"
          >
            <div className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-card">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                  {(() => {
                    const Icon = getIcon(activeApp.category);
                    return <Icon className="w-4 h-4 text-primary" />;
                  })()}
                </div>
                <h2 className="font-bold">{activeApp.name}</h2>
              </div>
              <Button size="icon" variant="ghost" onClick={() => setActiveApp(null)}>
                <X className="w-6 h-6" />
              </Button>
            </div>
            <div className="flex-1 bg-black/20 flex items-center justify-center p-4">
              <div className="w-full max-w-4xl aspect-video bg-card rounded-2xl border border-white/10 flex flex-col items-center justify-center text-center p-12">
                <Maximize2 className="w-16 h-16 text-primary/40 mb-6" />
                <h3 className="text-2xl font-bold mb-2">Mini App Sandbox</h3>
                <p className="text-muted-foreground max-w-md">
                  Đang chạy <strong>{activeApp.name}</strong> trong môi trường cách ly an toàn. 
                  (Đây là bản mô phỏng giao diện Viewer).
                </p>
                <Button variant="outline" className="mt-8" onClick={() => setActiveApp(null)}>
                  Đóng Sandbox
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
