import { Route, Switch } from "wouter";
import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import { useLayoutEffect } from "react";
import CertificationsPage from "./pages/CertificationsPage";
import Portfolio from "./pages/Portfolio";
import NotFound from "./pages/not-found";
import "./App.css";

export default function App() {
  useLayoutEffect(() => {
    const preloader = document.getElementById("site-preloader");
    if (!preloader) return;

    preloader.setAttribute("aria-hidden", "true");
    preloader.dataset.ready = "";
    const timer = window.setTimeout(() => preloader.remove(), 260);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <Switch>
          <Route path="/" component={Portfolio} />
          <Route path="/certifications" component={CertificationsPage} />
          <Route component={NotFound} />
        </Switch>
      </LazyMotion>
    </MotionConfig>
  );
}
