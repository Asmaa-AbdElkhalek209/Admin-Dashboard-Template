"use client";

import { useState } from "react";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";

export default function Layout({ children }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-background">

      {/* Sidebar */}
      <Sidebar open={open} setOpen={setOpen} />

      {/* Main Content Area */}
      <div className={`flex-1 flex justify-center items-center content-center   flex-col transition-all duration-300 ${open ? "mr-60 md:mr-64" : "mr-16"}`}>

        {/* Navbar */}
        <Navbar toggleSidebar={() => setOpen(!open)} />

        {/* Page Content */}
        <main className="flex-1 flex justify-center items-center py-10 w-full">
          <div className="w-full">
            {children}
          </div>
        </main>

      </div>
    </div>
  );
}
