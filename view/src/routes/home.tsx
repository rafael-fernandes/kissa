import React from "react";
import { Navbar } from "@/components/navbar";
import { InventoryHeroSection } from "@/components/inventory-hero-section";
import { InventoryToolsGrid } from "@/components/inventory-tools-grid";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white pb-8">
      <Navbar />
      <InventoryHeroSection />
      <InventoryToolsGrid />
    </div>
  );
}
