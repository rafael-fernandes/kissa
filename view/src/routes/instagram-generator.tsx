import React from "react";
import { createRoute, type RootRoute } from "@tanstack/react-router";
import { InstagramPostGenerator } from "@/components/instagram-post-generator";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

function InstagramGeneratorPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16">
        <InstagramPostGenerator />
      </div>
      <Footer />
    </div>
  );
}

export default (parentRoute: RootRoute) =>
  createRoute({
    path: "/instagram-generator",
    component: InstagramGeneratorPage,
    getParentRoute: () => parentRoute,
  });
