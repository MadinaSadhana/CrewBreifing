import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { OrderProvider } from "@/contexts/OrderContext";
import { NotificationProvider } from "@/contexts/NotificationContext";
import Dashboard from "@/pages/dashboard";
import Briefing from "@/pages/briefing";
import Checklist from "@/pages/checklist";
import Crew from "@/pages/crew";
import Notams from "@/pages/notams";
import Dispatch from "@/pages/dispatch";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/briefing" component={Briefing} />
      <Route path="/checklist" component={Checklist} />
      <Route path="/crew" component={Crew} />
      <Route path="/notams" component={Notams} />
      <Route path="/dispatch" component={Dispatch} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <NotificationProvider>
        <OrderProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </OrderProvider>
      </NotificationProvider>
    </QueryClientProvider>
  );
}

export default App;
