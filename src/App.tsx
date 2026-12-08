import { Route, Switch } from "wouter";
import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import CertificationsPage from "./pages/CertificationsPage";
import Portfolio from "./pages/Portfolio";
import NotFound from "./pages/not-found";
import "./App.css";

export default function App() {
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
