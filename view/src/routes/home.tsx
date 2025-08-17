import React from "react";
import { createRoute, type RootRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { ToolsGrid } from "@/components/tools-grid";
import { Footer } from "@/components/footer";

function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <ToolsGrid />
      <Footer />
    </div>
  );
}

export default (parentRoute: RootRoute) =>
  createRoute({
    path: "/",
    component: HomePage,
    getParentRoute: () => parentRoute,
  });
