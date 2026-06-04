"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import {
  Search, ShoppingBag, Heart, User, Menu, X, ChevronDown,
  Store, LayoutDashboard, Shield, BarChart3, Globe,
  Users, Package, FileText, MessageSquare, LogOut, Settings
} from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "/catalog", label: "Products" },
  { href: "/suppliers", label: "Suppliers" },
  { href: "/stock-lots", label: "Stock Lots" },
  { href: "/rfq", label: "RFQs" },
];

const roleLinks = {
  buyer: [
    { href: "/buyer/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/buyer/dashboard?tab=saved", label: "Saved Items", icon: Heart },
    { href: "/buyer/dashboard?tab=rfqs", label: "My RFQs", icon: FileText },
    { href: "/buyer/dashboard?tab=inquiries", label: "Inquiries", icon: MessageSquare },
  ],
  supplier: [
    { href: "/supplier/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/supplier/dashboard?tab=products", label: "Products", icon: Package },
    { href: "/supplier/dashboard?tab=rfqs", label: "RFQs", icon: FileText },
    { href: "/supplier/dashboard?tab=inquiries", label: "Inquiries", icon: MessageSquare },
  ],
  admin: [
    { href: "/admin/dashboard", label: "Dashboard", icon: Shield },
    { href: "/admin/dashboard?tab=users", label: "Users", icon: Users },
    { href: "/admin/dashboard?tab=suppliers", label: "Suppliers", icon: Store },
    { href: "/admin/dashboard?tab=analytics", label: "Analytics", icon: BarChart3 },
  ],
};

export function Header() {
  const pathname = usePathname();
  const { currentRole, setCurrentRole, searchQuery, setSearchQuery, savedProducts, shortlistedProducts } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      {/* Top Bar */}
      <div className="hidden lg:flex h-8 items-center justify-between border-b bg-gray-50 px-6 text-xs text-gray-500">
        <div className="flex items-center gap-4">
          <Globe className="h-3 w-3" />
          <span>Global B2B Sourcing Platform</span>
          <span className="text-gray-300">|</span>
          <span>🚀 Trusted by 10,000+ Buyers & Suppliers</span>
        </div>
        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 hover:text-gray-700">
              <span className="capitalize">{currentRole}</span>
              <ChevronDown className="h-3 w-3" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuItem onClick={() => setCurrentRole("buyer")}>
                <ShoppingBag className="mr-2 h-4 w-4" /> Buyer
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setCurrentRole("supplier")}>
                <Store className="mr-2 h-4 w-4" /> Supplier
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setCurrentRole("admin")}>
                <Shield className="mr-2 h-4 w-4" /> Admin
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Main Header */}
      <div className="flex h-16 items-center justify-between px-4 lg:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-sm">
            FM
          </div>
          <div className="hidden sm:block">
            <span className="text-lg font-bold tracking-tight">Fashion<span className="text-primary">Mall</span></span>
            <span className="ml-1.5 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">B2B</span>
          </div>
        </Link>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex flex-1 max-w-xl mx-6">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search products, suppliers, categories..."
              className="pl-9 h-10 bg-gray-50 border-gray-200"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          {currentRole === "buyer" && (
            <>
              <Link href="/buyer/dashboard?tab=saved">
                <Button variant="ghost" size="icon" className="relative">
                  <Heart className="h-5 w-5" />
                  {savedProducts.length > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px]">
                      {savedProducts.length}
                    </Badge>
                  )}
                </Button>
              </Link>
              <Link href="/comparison">
                <Button variant="ghost" size="icon" className="relative">
                  <ShoppingBag className="h-5 w-5" />
                  {shortlistedProducts.length > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px]">
                      {shortlistedProducts.length}
                    </Badge>
                  )}
                </Button>
              </Link>
            </>
          )}

          {/* Role-specific quick links */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center justify-center">
              <div className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-gray-100 transition-colors">
                <User className="h-5 w-5" />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="px-2 py-1.5 text-sm font-medium text-muted-foreground">
                Demo: <span className="capitalize font-semibold text-foreground">{currentRole}</span>
              </div>
              <DropdownMenuSeparator />
              {roleLinks[currentRole].map((link) => (
                <Link key={link.href} href={link.href}>
                  <DropdownMenuItem>
                    <link.icon className="mr-2 h-4 w-4" />
                    {link.label}
                  </DropdownMenuItem>
                </Link>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" /> Settings
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile Menu Toggle */}
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <div className="hidden lg:flex h-10 items-center border-t bg-gray-50/50 px-6">
        <nav className="flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                pathname.startsWith(link.href)
                  ? "bg-primary/10 text-primary"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
          {currentRole === "buyer" && (
            <Link
              href="/rfq/new"
              className="ml-4 px-3 py-1.5 text-sm font-medium text-white bg-primary rounded-md hover:bg-primary/90 transition-colors"
            >
              + Post RFQ
            </Link>
          )}
          {currentRole === "admin" && (
            <Link
              href="/analytics"
              className="px-3 py-1.5 text-sm font-medium rounded-md transition-colors text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            >
              <BarChart3 className="inline h-4 w-4 mr-1" /> Analytics
            </Link>
          )}
        </nav>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t bg-white p-4">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t my-2 pt-2">
              <div className="px-3 py-1 text-xs font-medium text-muted-foreground uppercase">Role: {currentRole}</div>
              {roleLinks[currentRole].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
