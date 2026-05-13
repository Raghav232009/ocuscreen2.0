import { Skeleton } from "@/components/ui/skeleton";
import {
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const HomePage = lazy(() => import("@/pages/HomePage"));
const ScreenPage = lazy(() => import("@/pages/ScreenPage"));
const ResultsPage = lazy(() => import("@/pages/ResultsPage"));
const HistoryPage = lazy(() => import("@/pages/HistoryPage"));
const ComparePage = lazy(() => import("@/pages/ComparePage"));
const SettingsPage = lazy(() => import("@/pages/SettingsPage"));

function PageLoader() {
  return (
    <div className="flex-1 p-8 space-y-4">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  );
}

function wrap(Component: React.ComponentType) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );
}

const rootRoute = createRootRoute();

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => wrap(HomePage),
});

const screenRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/screen",
  component: () => wrap(ScreenPage),
});

const resultsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/results",
  component: () => wrap(ResultsPage),
});

const historyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/history",
  component: () => wrap(HistoryPage),
});

const compareRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/compare",
  component: () => wrap(ComparePage),
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: () => wrap(SettingsPage),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  screenRoute,
  resultsRoute,
  historyRoute,
  compareRoute,
  settingsRoute,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
