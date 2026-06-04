"use client";

import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  X, LayoutDashboard, ShoppingBag, Store, Shield, BarChart3,
  FileText, Users, Package, MessageSquare, Star, ChevronRight,
  Globe
} from "lucide-react";

const demoLinks = [
  { href: "/buyer/dashboard", label: "Buyer Dashboard", icon: ShoppingBag, color: "text-blue-600", role: "buyer" },
  { href: "/supplier/dashboard", label: "Supplier Dashboard", icon: Store, color: "text-emerald-600", role: "supplier" },
  { href: "/admin/dashboard", label: "Admin Dashboard", icon: Shield, color: "text-purple-600", role: "admin" },
  { href: "/catalog", label: "Product Catalog", icon: Package, color: "text-orange-600", role: "all" },
  { href: "/suppliers", label: "Supplier Directory", icon: Users, color: "text-cyan-600", role: "all" },
  { href: "/stock-lots", label: "Stock Lots", icon: BarChart3, color: "text-rose-600", role: "all" },
  { href: "/rfq", label: "RFQ Workflow", icon: FileText, color: "text-indigo-600", role: "all" },
  { href: "/analytics", label: "Analytics", icon: BarChart3, color: "text-violet-600", role: "all" },
  { href: "/comparison", label: "Product Comparison", icon: Star, color: "text-amber-600", role: "all" },
];

export function DemoPanel() {
  const { demoPanelOpen, setDemoPanelOpen, currentRole } = useStore();

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        onClick={() => setDemoPanelOpen(!demoPanelOpen)}
        className="fixed bottom-24 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
      >
        <LayoutDashboard className="h-6 w-6" />
      </button>

      {/* Label */}
      <div className="fixed bottom-[172px] right-6 z-50">
        <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-medium text-primary backdrop-blur-sm">
          Demo Nav
        </span>
      </div>

      {/* Panel Overlay */}
      {demoPanelOpen && (
        <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm" onClick={() => setDemoPanelOpen(false)} />
      )}

      {/* Panel */}
      <div
        className={`fixed bottom-0 right-0 z-50 h-[85vh] w-full max-w-sm border-l bg-white shadow-2xl transition-transform duration-300 ${
          demoPanelOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Globe className="h-4 w-4 text-primary" />
            </div>
            <div>
              <h2 className="text-sm font-bold">Demo Navigation</h2>
              <p className="text-[10px] text-muted-foreground">Explore All Features</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setDemoPanelOpen(false)}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="overflow-y-auto h-[calc(85vh-64px)] p-4">
          {/* Current Role */}
          <div className="mb-4 rounded-lg bg-gradient-to-r from-primary/5 to-primary/10 p-3">
            <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Current View</p>
            <div className="mt-1 flex items-center gap-2">
              <Badge variant="outline" className="capitalize">
                {currentRole}
              </Badge>
              <span className="text-xs text-muted-foreground">Role</span>
            </div>
          </div>

          {/* Quick Actions */}
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Quick Links
          </p>
          <div className="space-y-1">
            {demoLinks.map((link) => {
              const Icon = link.icon;
              const isActive = link.role === "all" || link.role === currentRole;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setDemoPanelOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    isActive
                      ? "hover:bg-gray-100 text-gray-900"
                      : "text-gray-400 cursor-not-allowed"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${link.color}`} />
                  <span>{link.label}</span>
                  <ChevronRight className="ml-auto h-3.5 w-3.5 text-gray-300" />
                  {!isActive && (
                    <Badge variant="secondary" className="text-[9px] px-1.5 py-0">
                      Switch role
                    </Badge>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Role Switcher */}
          <div className="mt-6 rounded-lg border p-4">
            <p className="mb-3 text-xs font-semibold">Switch Demo Role</p>
            <div className="flex gap-2">
              {(["buyer", "supplier", "admin"] as const).map((role) => {
                const isActive = currentRole === role;
                return (
                  <button
                    key={role}
                    onClick={() => {
                      useStore.getState().setCurrentRole(role);
                    }}
                    className={`flex-1 rounded-md py-2 text-xs font-medium capitalize transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {role}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Info */}
          <div className="mt-4 rounded-lg bg-gray-50 p-3">
            <p className="text-xs text-muted-foreground">
              <span className="font-semibold text-gray-700">💡 Demo Mode</span>
              <br />
              All data is simulated for demonstration purposes. 
              No login required to explore the full marketplace.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
