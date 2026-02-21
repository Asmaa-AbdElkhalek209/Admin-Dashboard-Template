"use client";

import { useState, useEffect } from "react";
import { Bell, Search, Sun, Menu, Moon } from "lucide-react";
import Image from "next/image";
import userImg from "../../assets/user.jpg";

export default function Navbar({ toggleSidebar }) {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode");
    setDarkMode(savedMode !== "false");
  }, []);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");

    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  return (
    <div className="w-full flex items-center justify-between p-4 md:p-6 bg-background2 text-textBase shadow-md">
      {/* Left: Sidebar Toggle + Search */}
      <div className="flex items-center gap-4 flex-1">
        <button onClick={toggleSidebar}>
          <Menu size={28} />
        </button>
{/* 
        <div className="relative w-full max-w-md">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-white" />
          <input
            type="text"
            placeholder="بحث ......."
            className="bg-background2 text-white w-full py-2 pl-10 pr-3 rounded-md focus:outline-none"
          />
        </div> */}
      </div>

      {/* Right: Icons */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-md hover:bg-white/5 transition"
        >
          {darkMode ? <Sun size={22} /> : <Moon size={22} />}
        </button>

        <Bell className="cursor-pointer" size={22} />

        <div className="w-10 h-10 rounded-full overflow-hidden">
          <Image src={userImg} alt="User" width={80} height={80} className="object-cover w-full h-full" />
        </div>
      </div>
    </div>
  );
}
