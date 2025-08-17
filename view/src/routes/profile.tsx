import React from "react";
import { Navbar } from "@/components/navbar";
import LoggedProvider from "@/components/logged-provider";
import { ProfileContent } from "../components/profile-content";

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16 p-6">
        <LoggedProvider>
          <ProfileContent />
        </LoggedProvider>
      </div>
    </div>
  );
}
