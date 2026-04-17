"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  // Don't show public navbar on admin routes
  if (pathname.startsWith("/admin")) {
    return null;
  }

  const links = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/#projects" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-dark-base/80 backdrop-blur-md border-b border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="font-bold text-xl glow-text text-brand tracking-tighter">
            PORTO<span className="text-white">FALCO</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  pathname === link.href ? "text-brand" : "text-gray-400 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <Link
            href="/admin/login"
            className="text-xs font-mono text-gray-500 hover:text-brand transition-colors"
          >
            Admin
          </Link>
        </div>
      </div>
    </nav>
  );
}
