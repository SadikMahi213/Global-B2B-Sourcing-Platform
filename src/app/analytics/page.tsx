"use client";

import { MainLayout } from "@/components/layout/MainLayout";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { products } from "@/lib/data/products";
import { suppliers } from "@/lib/data/suppliers";
import { rfqs } from "@/lib/data/rfqs";
import { ChevronRight, TrendingUp, TrendingDown, BarChart3, PieChart, Activity } from "lucide-react";

export default function AnalyticsPage() {
  const totalViews = products.reduce((sum, p) => sum + p.views, 0);
  const totalInquiries = products.reduce((sum, p) => sum + p.inquiries, 0);
  const wonRfqs = rfqs.filter(r => r.status === "won").length;
  const lostRfqs = rfqs.filter(r => r.status === "lost").length;
  const conversionRate = totalViews > 0 ? ((totalInquiries / totalViews) * 100).toFixed(1) : "0";

  const categoryData = [...new Set(products.map(p => p.category))].map(cat => {
    const catProducts = products.filter(p => p.category === cat);
    return {
      name: cat,
      count: catProducts.length,
      views: catProducts.reduce((s, p) => s + p.views, 0),
      inquiries: catProducts.reduce((s, p) => s + p.inquiries, 0),
    };
  });

  const countryData = [...new Set(products.map(p => p.countryOfOrigin))].map(country => {
    const countryProducts = products.filter(p => p.countryOfOrigin === country);
    return {
      name: country,
      products: countryProducts.length,
      suppliers: suppliers.filter(s => s.country === country).length,
      views: countryProducts.reduce((s, p) => s + p.views, 0),
    };
  });

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthlyData = Array.from({ length: 12 }, (_, i) => ({
    month: monthNames[i],
    rfqs: Math.floor(Math.random() * 20) + 5,
    inquiries: Math.floor(Math.random() * 40) + 10,
    orders: Math.floor(Math.random() * 15) + 3,
    revenue: Math.floor(Math.random() * 50000) + 10000,
  }));

  const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium">Analytics</span>
        </div>

        <div className="mb-6">
          <h1 className="text-2xl font-bold">Platform Analytics</h1>
          <p className="text-sm text-muted-foreground">Comprehensive insights into platform performance</p>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Total Product Views</p>
              <p className="text-2xl font-bold">{totalViews.toLocaleString()}</p>
              <div className="flex items-center gap-1 text-xs text-green-600 mt-1">
                <TrendingUp className="h-3 w-3" /> +12.5% vs last month
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Total Inquiries</p>
              <p className="text-2xl font-bold">{totalInquiries.toLocaleString()}</p>
              <div className="flex items-center gap-1 text-xs text-green-600 mt-1">
                <TrendingUp className="h-3 w-3" /> +8.3% vs last month
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Inquiry Conversion</p>
              <p className="text-2xl font-bold">{conversionRate}%</p>
              <div className="flex items-center gap-1 text-xs text-red-600 mt-1">
                <TrendingDown className="h-3 w-3" /> -0.5% vs last month
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">RFQ Win Rate</p>
              <p className="text-2xl font-bold">{wonRfqs + lostRfqs > 0 ? Math.round((wonRfqs / (wonRfqs + lostRfqs)) * 100) : 0}%</p>
              <div className="flex items-center gap-1 text-xs text-green-600 mt-1">
                <TrendingUp className="h-3 w-3" /> +3.2% vs last month
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Monthly Revenue Chart (bar chart) */}
        <Card className="mb-6">
          <CardHeader><h2 className="font-bold">Monthly Revenue</h2></CardHeader>
          <CardContent>
            <div className="flex items-end gap-1 h-40">
              {monthlyData.map((d) => (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-primary/20 rounded-t relative group" style={{ height: `${(d.revenue / maxRevenue) * 100}%` }}>
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-medium opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white px-1.5 py-0.5 rounded whitespace-nowrap">
                      ${d.revenue.toLocaleString()}
                    </div>
                  </div>
                  <span className="text-[9px] text-muted-foreground">{d.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Category Distribution */}
          <Card>
            <CardHeader><h2 className="font-bold">Category Performance</h2></CardHeader>
            <CardContent className="space-y-3">
              {categoryData.map((cat) => (
                <div key={cat.name}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="font-medium">{cat.name}</span>
                    <span className="text-muted-foreground text-xs">{cat.count} products</span>
                  </div>
                  <div className="flex gap-2 text-xs text-muted-foreground mb-1">
                    <span>👁 {cat.views.toLocaleString()} views</span>
                    <span>💬 {cat.inquiries} inquiries</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${(cat.views / Math.max(...categoryData.map(c => c.views))) * 100}%` }} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Country Distribution */}
          <Card>
            <CardHeader><h2 className="font-bold">Supplier Countries</h2></CardHeader>
            <CardContent className="space-y-3">
              {countryData.map((c) => (
                <div key={c.name} className="flex items-center gap-3">
                  <span className="w-16 text-sm font-medium">{c.name}</span>
                  <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
                    <div className="h-full rounded-full bg-blue-500" style={{ width: `${(c.products / Math.max(...countryData.map(x => x.products))) * 100}%` }} />
                  </div>
                  <span className="text-xs text-muted-foreground w-20 text-right">{c.suppliers} suppliers</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Additional Analytics */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><h2 className="font-bold">Monthly Trends</h2></CardHeader>
            <CardContent>
              <div className="space-y-3">
                {monthlyData.slice(-6).map(d => (
                  <div key={d.month} className="flex items-center justify-between text-sm">
                    <span className="font-medium">{d.month}</span>
                    <div className="flex gap-3 text-xs text-muted-foreground">
                      <span>RFQs: {d.rfqs}</span>
                      <span>Orders: {d.orders}</span>
                      <span className="font-medium text-primary">${d.revenue.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><h2 className="font-bold">Top Performing Products</h2></CardHeader>
            <CardContent className="space-y-2">
              {products.sort((a, b) => b.views - a.views).slice(0, 5).map((p, idx) => (
                <div key={p.id} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-muted-foreground w-5">#{idx + 1}</span>
                  <div className="w-8 h-8 rounded bg-gray-100 overflow-hidden shrink-0">
                    <img src={p.images[0]?.url} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.views.toLocaleString()} views · {p.inquiries} inquiries</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Summary Stats */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-0">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-blue-700">{products.length.toLocaleString()}</p>
              <p className="text-xs text-blue-600">Total Products</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-0">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-green-700">{suppliers.length}</p>
              <p className="text-xs text-green-600">Total Suppliers</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-0">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-purple-700">{rfqs.length}</p>
              <p className="text-xs text-purple-600">Total RFQs</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-0">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-amber-700">{wonRfqs}/{rfqs.length}</p>
              <p className="text-xs text-amber-600">Won RFQs</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
