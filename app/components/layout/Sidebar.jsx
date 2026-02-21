"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Users,
  Folder,
  Mail,
  Home,
  Calendar,
  FileText,
  Trash,
  ChevronRight,
  LogOut,
} from "lucide-react";
import Image from "next/image";
import logo from "../../assets/logo.png";

export default function Sidebar({ open, setOpen }) {
  const pathname = usePathname();

  const menu = [
    { label: "لوحة التحكم", icon: <Home size={20} />, href: "/dashboard" },
    { label: "المشاريع", icon: <Folder size={20} />, href: "/dashboard/projects" },
    { label: "الموظفين", icon: <Users size={20} />, href: "/dashboard/employees" },
    { label: "العملاء", icon: <Users size={20} />, href: "/dashboard/clients" },
    { label: "الفعاليات", icon: <Calendar size={20} />, href: "/dashboard/events" },
    { label: "الصفحات", icon: <FileText size={20} />, href: "/dashboard/pages" },
    { label: "الرسائل", icon: <Mail size={20} />, href: "/dashboard/messages" },
    { label: "المهملات", icon: <Trash size={20} />, href: "/dashboard/trash" },
  ];

  const checkActive = (href) => pathname === href;

  return (
    <div
      className={`${
        open ? "w-60 md:w-64" : "w-20 px-1 flex items-center justify-center  "
      } bg-background2 px-3 flex flex-col transition-all duration-300 fixed top-0 right-0 h-full text-textBase shadow-lg z-50 py-3`}
    >
      {/* Logo */}
      <div className="flex items-center justify-center h-20 p-4">
        <Image
          src={logo}
          alt="Logo"
          className={`transition-all duration-300 ${open ? "w-36" : "w-10"}`}
        />
      </div>

      {/* Menu */}
      <ul className="flex-1 mt-4 flex flex-col gap-2">
        {menu.map((item, i) => {
          const isActive = checkActive(item.href);

          return (
            <li key={i}>
              <Link href={item.href}>
                <div
                  className={`flex items-center justify-between p-3 cursor-pointer rounded-md transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-l from-secondary to-primary text-white/90 "
                      : "hover:bg-white/5"
                  }`}
                >
                  {/* Main Icon + Text */}
                  <div
                    className={`flex items-center gap-3 ${
                      !open && "justify-center"
                    }`}
                  >
                    {/* Main Icon */}
                    <span>
                      {item.icon}
                    </span>

                    {/* Text */}
                    {open && (
                      <span className="flex-1 text-sm md:text-base">
                        {item.label}
                      </span>
                    )}
                  </div>

                  {/* Chevron */}
                  {open && <ChevronRight size={18} />}
                </div>
              </Link>
            </li>
          );
        })}
      </ul>


      {/* Logout */}
      <div className="p-4">
        <button
          className={`flex items-center gap-3 w-full p-3 text-red-500 font-semibold rounded-md transition-colors duration-200 ${
            !open && "justify-center"
          }`}
        >
          <LogOut size={22} />
          {open && <span>تسجيل الخروج</span>}
        </button>
      </div>
    </div>
  );
}
