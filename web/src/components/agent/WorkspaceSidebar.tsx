"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sparkle,
  SquaresFour,
  Compass,
  FolderOpen,
  ClockCounterClockwise,
  Gear,
  DotsThree,
} from "@phosphor-icons/react";

const navItems = [
  { id: "dashboard", href: "/app", label: "Dashboard", icon: SquaresFour },
  { id: "discovery", href: "#", label: "Discovery", icon: Compass },
  { id: "workspaces", href: "/agent", label: "Workspaces", icon: FolderOpen },
  { id: "history", href: "#", label: "History", icon: ClockCounterClockwise },
];

const activeAgents = [
  { name: "Market Analyst", color: "bg-emerald-500", glow: "shadow-[0_0_8px_rgba(16,185,129,0.5)]" },
  { name: "Code Architect", color: "bg-primary", glow: "shadow-[0_0_8px_rgba(91,43,238,0.5)]" },
];

export function WorkspaceSidebar() {
  const pathname = usePathname();
  const isAgent = pathname === "/agent";

  return (
    <aside className="w-64 border-r border-border-dark flex flex-col bg-surface-dark/50 shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <Sparkle className="text-white text-xl" weight="fill" />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-white">Aura</h1>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map(({ id, href, label, icon: Icon }) => {
          const active = href === "/app" ? pathname === "/app" : isAgent && href === "/agent";
          return (
            <Link
              key={id}
              href={href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                active
                  ? "aura-sidebar-active font-medium"
                  : "text-slate-400 hover:text-slate-100 hover:bg-white/5"
              }`}
            >
              <Icon className="text-[22px]" />
              <span className="text-sm">{label}</span>
            </Link>
          );
        })}
        <div className="pt-8 pb-2 px-3">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Active Agents
          </span>
        </div>
        {activeAgents.map(({ name, color, glow }) => (
          <button
            key={name}
            type="button"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/5 transition-all w-full text-left"
          >
            <div className={`w-2 h-2 rounded-full ${color} ${glow}`} />
            <span className="text-sm font-medium">{name}</span>
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-border-dark space-y-4">
        <Link
          href="/app/settings"
          className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-slate-100 rounded-lg transition-colors"
        >
          <Gear className="text-[22px]" />
          <span className="text-sm font-medium">Settings</span>
        </Link>
        <div className="flex items-center gap-3 p-2 bg-white/5 rounded-xl">
          <div className="w-8 h-8 rounded-full bg-slate-700 shrink-0" />
          <div className="flex-1 overflow-hidden min-w-0">
            <p className="text-xs font-semibold truncate text-slate-200">Alex Chen</p>
            <p className="text-[10px] text-slate-500 truncate">Pro Account</p>
          </div>
          <button
            type="button"
            className="p-1 text-slate-500 hover:text-slate-300 rounded"
            aria-label="More"
          >
            <DotsThree className="text-lg" weight="bold" />
          </button>
        </div>
      </div>
    </aside>
  );
}
