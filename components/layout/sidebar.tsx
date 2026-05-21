"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  Wallet,
  Calendar,
  Bot,
  FileCheck,
  ClipboardCheck,
} from "lucide-react";



const menus = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Recruitment",
    path: "/recruitment",
    icon: Users,
  },
  {
    name: "Verification",
    path: "/verification",
    icon: FileCheck,
  },
  {
    name: "Approvals",
    path: "/approvals",
    icon: ClipboardCheck,
  },
  {
    name: "Payroll",
    path: "/payroll",
    icon: Wallet,
  },
  {
    name: "Attendance",
    path: "/attendance",
    icon: Calendar,
  },
  {
    name: "AI Agents",
    path: "/ai-agents",
    icon: Bot,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-72 border-r border-zinc-800 bg-zinc-950 p-5">
      <h1 className="text-3xl font-bold mb-10">
        AI HRMS
      </h1>

      <div className="space-y-2">
        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <Link
              key={menu.path}
              href={menu.path}
              className="flex items-center gap-3 rounded-xl p-4 hover:bg-zinc-900 transition"
            >
              <Icon size={20} />
              <span>{menu.name}</span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}