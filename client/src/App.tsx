import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import ScrollToTop from "./components/ScrollToTop";
import { useEffect } from "react";
import { initAnalytics } from "./utils/analytics";
import Home from "./pages/Home";
import WhatWeDo from "./pages/WhatWeDo";
import HowItWorks from "./pages/HowItWorks";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProductionPower from "./pages/ProductionPower";
import Programming from "./pages/Programming";
import Engagement from "./pages/Engagement";
import Revenue from "./pages/Revenue";
import Growth from "./pages/Growth";
import Legal from "./pages/Legal";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/what-we-do"} component={WhatWeDo} />
      <Route path={"/how-it-works"} component={HowItWorks} />
      <Route path={"/about"} component={About} />
      <Route path={"/contact"} component={Contact} />
      <Route path={"/production"} component={ProductionPower} />
      <Route path={"/programming"} component={Programming} />
      <Route path={"/engagement"} component={Engagement} />
      <Route path={"/revenue"} component={Revenue} />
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
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <ScrollToTop />
            <Router />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
