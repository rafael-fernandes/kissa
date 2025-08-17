import React from "react";
import { InstagramPostGenerator } from "@/components/instagram-post-generator";
import { Navbar } from "@/components/navbar";

export default function InstagramGeneratorPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16">
        <InstagramPostGenerator />
      </div>
    </div>
  );
}
