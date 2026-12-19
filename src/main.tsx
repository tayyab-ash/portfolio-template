import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router/dom";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./styles/index.css";
import { router } from "./router";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* Animation features ship in the main bundle. A separately loaded chunk breaks pages that
        were opened before a deploy, because the deploy removes the old chunk file. */}
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
      </MotionConfig>
    </LazyMotion>
  </StrictMode>,
);
