"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  SquaresFour,
  Briefcase,
  MicrophoneStage,
  Lightbulb,
  FileText,
  FileMagnifyingGlass,
  Gear,
  ClockCounterClockwise,
  MagnifyingGlass,
  Plus,
  Bell,
  MagicWand,
  SignOut,
  ChatCircle,
  Robot,
} from "@phosphor-icons/react";

const navItems = [
  { href: "/app", label: "Dashboard", icon: SquaresFour },
  { href: "/agent", label: "Agent", icon: Robot },
  { href: "/app/chat", label: "Research", icon: ChatCircle },
  { href: "/app/projects", label: "Projects", icon: Briefcase },
  { href: "/app/interviews", label: "Interviews", icon: MicrophoneStage },
  { href: "/app/findings", label: "Findings", icon: Lightbulb },
  { href: "/app/reports", label: "Reports", icon: FileText },
  { href: "/app/sources", label: "Sources", icon: FileMagnifyingGlass },
];
const bottomNav = [
  { href: "/app/activity", label: "Activity", icon: ClockCounterClockwise },
  { href: "/app/settings", label: "Settings", icon: Gear },
];

function initials(name: string | null | undefined, email: string) {
  if (name?.trim()) {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2)
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return name.slice(0, 2).toUpperCase();
  }
  return email.slice(0, 2).toUpperCase();
}

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [userLabel, setUserLabel] = React.useState("…");
  const [userInitials, setUserInitials] = React.useState("…");

  React.useEffect(() => {
    fetch("/api/auth/session")
      .then((r) => r.json())
      .then((s) => {
        if (s?.user) {
          setUserInitials(initials(s.user.name, s.user.email));
          setUserLabel(s.user.name || s.user.email);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex font-display overflow-x-hidden">
      {/* Sidebar — Stitch: w-64, rounded nav items, primary/10 active */}
      <aside className="w-64 flex-shrink-0 flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
        <div className="p-4 flex flex-col gap-6 h-full">
          <Link href="/app" className="flex items-center gap-3">
            <div className="bg-primary/10 rounded-lg p-2 flex items-center justify-center">
              <MagicWand className="text-primary text-2xl" weight="fill" />
            </div>
            <div className="flex flex-col">
              <span className="text-slate-900 dark:text-white text-lg font-bold leading-tight">
                Premium AI
              </span>
              <span className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">
                Market Research
              </span>
            </div>
          </Link>
          <nav className="flex flex-col gap-1 flex-1">
            {navItems.map(({ href, label, icon: Icon }) => {
              const active = pathname === href || (href !== "/app" && pathname.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    active
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <Icon className="text-xl" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
          <nav className="flex flex-col gap-1 mt-auto">
            {bottomNav.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Icon className="text-xl" />
                <span>{label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </aside>
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <header className="h-16 flex items-center justify-between px-6 md:px-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex-shrink-0 z-10">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Dashboard Overview
          </h2>
          <div className="flex flex-1 max-w-xl mx-4 md:mx-8">
            <div className="relative w-full group">
              <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary text-lg pointer-events-none" />
              <input
                type="search"
                placeholder="Search projects, reports, or insights..."
                className="block w-full pl-10 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
              />
            </div>
          </div>
          <div className="flex items-center gap-4 ml-4">
            <Link
              href="/app/projects"
              className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium text-sm inline-flex items-center gap-2 transition-colors shadow-sm"
            >
              <Plus className="text-sm" />
              New Project
            </Link>
            <button
              type="button"
              className="relative p-2 text-slate-400 hover:text-slate-500 dark:hover:text-slate-300 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="text-xl" />
              <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900" />
            </button>
            <div className="flex items-center gap-2">
              <div
                className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-sm"
                title={userLabel}
              >
                {userInitials}
              </div>
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/" })}
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-lg transition-colors"
                aria-label="Sign out"
              >
                <SignOut className="text-lg" />
              </button>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-background-light dark:bg-background-dark">
          {children}
        </main>
      </div>
    </div>
  );
}
