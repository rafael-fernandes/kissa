import React from "react";
import { Navbar } from "@/components/navbar";
import { InventoryHeroSection } from "@/components/inventory-hero-section";
import { InventoryToolsGrid } from "@/components/inventory-tools-grid";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <InventoryHeroSection />
      <InventoryToolsGrid />
      <Footer />
    </div>
  );
}
