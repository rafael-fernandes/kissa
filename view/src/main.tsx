import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createRouter, createRootRoute, createRoute, Outlet } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster } from "./components/ui/sonner";
import { Footer } from "./components/footer";
import "./styles.css";

// Import components directly
import HomePage from "./routes/home";
import ProfilePage from "./routes/profile";
import InstagramGeneratorPage from "./routes/instagram-generator";
import InventoryManagerPage from "./routes/inventory-manager";
import InventoryPage from "./routes/inventory";

// Layout wrapper component
function LayoutWrapper() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 pb-8">
        <Outlet />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

// Create a root route
const rootRoute = createRootRoute({
  component: LayoutWrapper,
});

// Create individual routes
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: ProfilePage,
});

const instagramGeneratorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/instagram-generator",
  component: InstagramGeneratorPage,
});

const inventoryManagerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/inventory-manager",
  component: InventoryManagerPage,
});

const inventoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/inventory",
  component: InventoryPage,
});

// Create the route tree
const routeTree = rootRoute.addChildren([
  homeRoute,
  profileRoute,
  instagramGeneratorRoute,
  inventoryManagerRoute,
  inventoryRoute,
  // OAuth routes are handled automatically by Deco runtime
]);

// Create the router instance
const router = createRouter({ routeTree });

// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// Create a client
const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </React.StrictMode>,
);
