"use client";

import { MainLayout } from "@/components/layout/MainLayout";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { products } from "@/lib/data/products";
import { toast } from "sonner";
import { Search, MapPin, Package, Clock, Truck, ChevronRight, ShoppingCart, Zap } from "lucide-react";
import { useState } from "react";

export default function StockLotsPage() {
  const [search, setSearch] = useState("");
  const stockLots = products.filter(p => p.category === "Stock Lot" || p.discount);
  const filtered = stockLots.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="rounded-2xl bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 p-8 mb-8 text-white">
          <div className="max-w-2xl">
            <Badge className="bg-white/20 text-white border-white/30 mb-3">🔥 Clearance Deals</Badge>
            <h1 className="text-3xl font-bold">Stock Lots & Clearance</h1>
            <p className="mt-2 text-white/80">Source bulk inventory at unbeatable prices. Ready stock for immediate dispatch.</p>
            <div className="relative mt-4 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
              <Input placeholder="Search stock lots..." className="pl-9 bg-white/10 border-white/20 text-white placeholder:text-white/60" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => {
            const clearancePrice = product.wholesalePrice * (product.discount ? (100 - product.discount) / 100 : 0.5);
            return (
              <Link key={product.id} href={`/catalog/${product.id}`}>
                <Card className="group border-2 border-orange-100 shadow-sm hover:shadow-lg transition-all overflow-hidden">
                  <div className="relative aspect-square overflow-hidden bg-gray-100">
                    <img src={product.images[0]?.url || "/placeholder.svg"} alt={product.name} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                    <Badge className="absolute top-2 left-2 bg-orange-500 text-white text-xs">🔥 Clearance</Badge>
                    {product.discount && <Badge className="absolute top-2 right-2 bg-red-500 text-white text-xs">-{product.discount}%</Badge>}
                  </div>
                  <CardContent className="p-3">
                    <h3 className="text-sm font-semibold line-clamp-1">{product.name}</h3>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-xl font-bold text-red-600">${clearancePrice.toFixed(2)}</span>
                      <span className="text-sm text-muted-foreground line-through">${product.wholesalePrice.toFixed(2)}</span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" /> {product.countryOfOrigin}
                      <span>·</span>
                      <Package className="h-3 w-3" /> MOQ: {product.moq} pcs
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1">
                      <Badge variant="secondary" className="text-[9px] bg-green-50 text-green-700 border-green-200">
                        <Truck className="h-2.5 w-2.5 mr-0.5" /> Ready Stock
                      </Badge>
                      <Badge variant="secondary" className="text-[9px] bg-blue-50 text-blue-700 border-blue-200">
                        <Zap className="h-2.5 w-2.5 mr-0.5" /> Quick Dispatch
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20"><Search className="mx-auto h-10 w-10 text-muted-foreground" /><h3 className="mt-3 text-lg font-semibold">No stock lots found</h3></div>
        )}
      </div>
    </MainLayout>
  );
}
