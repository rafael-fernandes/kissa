import React from "react";
import { InventoryManager } from "@/components/inventory-manager";
import { Navbar } from "@/components/navbar";

export default function InventoryManagerPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16 pb-8">
        <InventoryManager />
      </div>
    </div>
  );
}
