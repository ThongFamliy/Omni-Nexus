import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/Navigation";
import { useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";

import Landing from "@/pages/Landing";
import Chat from "@/pages/Chat";
import WalletPage from "@/pages/Wallet";
import CexDashboard from "@/pages/CexDashboard";
import MiniApps from "@/pages/MiniApps";
import VmsPage from "@/pages/Vms";
import NotFound from "@/pages/not-found";

function PrivateRoute({ component: Component, ...rest }: { component: React.ComponentType; [key: string]: any }) {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return <div className="h-screen flex items-center justify-center bg-background"><Loader2 className="animate-spin w-8 h-8 text-primary" /></div>;
  }

  if (!user) {
    // Auth hook handles redirection usually, but safe fallback
    return <Landing />;
  }

  return <Component {...rest} />;
}

function Router() {
  const { user } = useAuth();
  
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {user && <Navigation />}
      <main className={user ? "md:ml-72 flex-1 pt-16 md:pt-0" : "w-full"}>
        <Switch>
          <Route path="/" component={user ? Chat : Landing} />
          <Route path="/chat" component={() => <PrivateRoute component={Chat} />} />
          <Route path="/wallet" component={() => <PrivateRoute component={WalletPage} />} />
          <Route path="/cex" component={() => <PrivateRoute component={CexDashboard} />} />
          <Route path="/miniapps" component={() => <PrivateRoute component={MiniApps} />} />
          <Route path="/vms" component={() => <PrivateRoute component={VmsPage} />} />
          <Route component={NotFound} />
        </Switch>
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
