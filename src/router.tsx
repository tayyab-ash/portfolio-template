import { createBrowserRouter } from "react-router";
import { Layout } from "./components/layout/Layout";
import { RouteError } from "./components/layout/RouteError";
import HomePage from "./pages/HomePage";
import WorkPage from "./pages/WorkPage";
import ProjectPage from "./pages/ProjectPage";
import StackPage from "./pages/StackPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        ErrorBoundary: RouteError,
        children: [
          { index: true, Component: HomePage },
          { path: "work", Component: WorkPage },
          { path: "work/:slug", Component: ProjectPage },
          { path: "stack", Component: StackPage },
          { path: "contact", Component: ContactPage },
          { path: "*", Component: NotFoundPage },
        ],
      },
    ],
  },
]);
