import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import "./i18n";
import ScrollToTop from "./components/ScrollToTop";
import { useEffect } from "react";
import { initAnalytics } from "./utils/analytics";
import Home from "./pages/Home";
import WhatWeDo from "./pages/WhatWeDo";
import TheProcess from "./pages/TheProcess";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Infrastructure from "./pages/Infrastructure";
import Creative from "./pages/Creative";
import Engagement from "./pages/Engagement";
import Monetisation from "./pages/Monetisation";
import Growth from "./pages/Growth";
import Legal from "./pages/Legal";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/what-we-do"} component={WhatWeDo} />
      <Route path={"/process"} component={TheProcess} />
      <Route path={"/about"} component={About} />
      <Route path={"/contact"} component={Contact} />
      <Route path={"/infrastructure"} component={Infrastructure} />
      <Route path={"/creative"} component={Creative} />
      <Route path={"/engagement"} component={Engagement} />
      <Route path={"/monetisation"} component={Monetisation} />
      <Route path={"/growth"} component={Growth} />
      <Route path={"/legal"} component={Legal} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  useEffect(() => {
    initAnalytics();
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
      >
                  <TooltipProvider>
            <Toaster />
            <ScrollToTop />
            <Router />
                    </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
