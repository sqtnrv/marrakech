import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        {import.meta.env.MODE === "demo" ? <>
          <div role="status" style={{position:'fixed',bottom:0,left:0,right:0,zIndex:100,background:'#272118',color:'white',textAlign:'center',padding:8}}>Portfolio demo · Forms are simulated. No reservations are sent.</div>
          <Home />
        </> : <Router />}
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
