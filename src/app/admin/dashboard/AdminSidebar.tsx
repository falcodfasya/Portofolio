"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { LayoutDashboard, FolderKanban, Code2, Briefcase, MessageSquare, LogOut } from "lucide-react";

export default function AdminSidebar({ user }: { user: any }) {
  const pathname = usePathname();

  const links = [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Projects", href: "/admin/dashboard/projects", icon: FolderKanban },
    { name: "Skills", href: "/admin/dashboard/skills", icon: Code2 },
    { name: "Experience", href: "/admin/dashboard/experience", icon: Briefcase },
    { name: "Messages", href: "/admin/dashboard/messages", icon: MessageSquare },
  ];

  return (
    <div className="w-64 bg-dark-panel border-r border-dark-border h-full flex flex-col">
      <div className="p-6">
        <h2 className="text-2xl font-bold glow-text text-brand">Admin Panel</h2>
        <p className="text-sm text-gray-400 mt-1">Hello, {user?.name}</p>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${isActive
                ? "bg-brand/10 text-brand border border-brand/20 glow-border"
                : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{link.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-dark-border">
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="flex items-center gap-3 px-4 py-2 w-full text-left text-gray-400 hover:text-red-400 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}
