import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Dashboard from "@/pages/dashboard";
import PersonalityTypes from "@/pages/types";
import Compare from "@/pages/compare";
import SystemRuntime from "@/pages/runtime";
import Assessment from "@/pages/assessment";
import { useEffect } from "react";
import { analyticsEngine } from "./lib/analytics";
import { ChatWidget } from "@/components/chat-widget";

function Router() {
  const [location] = useLocation();

  // Initialize analytics
  useEffect(() => {
    analyticsEngine.initialize(null);
  }, []);

  // Track page views
  useEffect(() => {
    analyticsEngine.trackEvent('page_view', { path: location });
  }, [location]);

  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/types" component={PersonalityTypes} />
      <Route path="/compare" component={Compare} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/runtime" component={SystemRuntime} />
      <Route path="/assessment" component={Assessment} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
        <ChatWidget />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
