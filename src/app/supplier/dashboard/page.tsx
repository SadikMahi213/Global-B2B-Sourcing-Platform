"use client";

import { MainLayout } from "@/components/layout/MainLayout";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { products } from "@/lib/data/products";
import { suppliers } from "@/lib/data/suppliers";
import { rfqs } from "@/lib/data/rfqs";
import { toast } from "sonner";
import {
  Package, FileText, MessageSquare, TrendingUp, DollarSign,
  BarChart3, Eye, Clock, CheckCircle, XCircle, Star,
  Plus, ChevronRight, Users, AlertCircle, Activity, Factory
} from "lucide-react";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function SupplierDashboardContent() {
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get("tab") || "overview";
  const supplier = suppliers[0]; // First supplier for demo

  const totalProducts = products.filter(p => p.supplierId === supplier.id).length;
  const totalInquiries = products.reduce((sum, p) => sum + p.inquiries, 0);
  const totalViews = products.reduce((sum, p) => sum + p.views, 0);
  const revenue = totalProducts * 12500;
  const pendingRfqs = rfqs.filter(r => r.status === "pending").length;

  const stats = [
    { label: "Total Products", value: totalProducts, icon: Package, change: "+12%", color: "text-blue-600" },
    { label: "Active Inquiries", value: totalInquiries, icon: MessageSquare, change: "+8%", color: "text-green-600" },
    { label: "Pending RFQs", value: pendingRfqs, icon: FileText, change: "+23%", color: "text-purple-600" },
    { label: "Revenue (MTD)", value: `$${(revenue / 1000).toFixed(1)}K`, icon: DollarSign, change: "+15%", color: "text-emerald-600" },
  ];

  const leadMetrics = [
    { label: "Response Rate", value: `${supplier.responseRate}%`, progress: supplier.responseRate },
    { label: "Order Completion", value: "94%", progress: 94 },
    { label: "On-Time Delivery", value: "97%", progress: 97 },
    { label: "Quality Rating", value: `${supplier.rating}/5`, progress: (supplier.rating / 5) * 100 },
  ];

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Supplier Dashboard</h1>
            <p className="text-sm text-muted-foreground">{supplier.companyName}</p>
          </div>
          <div className="flex gap-2">
            <Link href="/supplier/dashboard?tab=products"><Button size="sm" variant="outline"><Package className="h-4 w-4 mr-1" /> Manage Products</Button></Link>
            <Button size="sm"><Plus className="h-4 w-4 mr-1" /> Add Product</Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {stats.map(stat => (
            <Card key={stat.label} className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                  <Badge variant="secondary" className="text-[10px] bg-green-50 text-green-700">{stat.change}</Badge>
                </div>
                <p className="text-2xl font-bold mt-2">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue={defaultTab} className="space-y-6">
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="rfqs">RFQs</TabsTrigger>
            <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Recent Products */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <h2 className="font-bold">Recent Products</h2>
                  <Link href="/supplier/dashboard?tab=products" className="text-xs text-primary hover:underline">View All</Link>
                </CardHeader>
                <CardContent className="space-y-3">
                  {products.filter(p => p.supplierId === supplier.id).slice(0, 5).map(product => (
                    <div key={product.id} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                        <img src={product.images[0]?.url} alt="" className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{product.name}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>${product.wholesalePrice.toFixed(2)}/pc</span>
                          <span>·</span>
                          <span>{product.views} views</span>
                        </div>
                      </div>
                      <Badge variant="outline" className={
                        product.qualityInspectionStatus === "passed" ? "bg-green-50 text-green-700" :
                        product.qualityInspectionStatus === "pending" ? "bg-yellow-50 text-yellow-700" : "bg-red-50 text-red-700"
                      }>{product.qualityInspectionStatus}</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Lead Metrics */}
              <Card>
                <CardHeader><h2 className="font-bold">Performance Metrics</h2></CardHeader>
                <CardContent className="space-y-4">
                  {leadMetrics.map(metric => (
                    <div key={metric.label}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-muted-foreground">{metric.label}</span>
                        <span className="font-semibold">{metric.value}</span>
                      </div>
                      <Progress value={metric.progress} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Pending RFQs */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <h2 className="font-bold">Pending RFQs</h2>
                <Link href="/supplier/dashboard?tab=rfqs" className="text-xs text-primary hover:underline">View All</Link>
              </CardHeader>
              <CardContent>
                {rfqs.filter(r => r.status === "pending").slice(0, 5).map((rfq, idx) => (
                  <Link key={rfq.id} href={`/rfq/${rfq.id}`}>
                    <div className={`flex items-center justify-between py-3 ${idx < 4 ? 'border-b' : ''} hover:bg-gray-50 px-2 -mx-2 rounded-lg transition-colors`}>
                      <div>
                        <p className="text-sm font-semibold">{rfq.productName}</p>
                        <p className="text-xs text-muted-foreground">{rfq.buyerCompany} · {rfq.quantity.toLocaleString()} {rfq.unit}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">{rfq.status}</Badge>
                        <Button size="sm" onClick={(e) => { e.preventDefault(); toast.success("Quote submitted!"); }}>Quote Now</Button>
                      </div>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <h2 className="font-bold">Your Products ({totalProducts})</h2>
                <Button size="sm"><Plus className="h-4 w-4 mr-1" /> Add Product</Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {products.filter(p => p.supplierId === supplier.id).map(product => (
                    <div key={product.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                        <img src={product.images[0]?.url} alt="" className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{product.name}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>${product.wholesalePrice.toFixed(2)}/pc</span>
                          <span>· MOQ: {product.moq}</span>
                          <span>· Stock: {product.stockAvailable ? "✓" : "✗"}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Eye className="h-3.5 w-3.5" /> {product.views}
                        <MessageSquare className="h-3.5 w-3.5 ml-1" /> {product.inquiries}
                      </div>
                      <Badge variant="outline" className={
                        product.qualityInspectionStatus === "passed" ? "bg-green-50 text-green-700" :
                        product.qualityInspectionStatus === "pending" ? "bg-yellow-50 text-yellow-700" : "bg-red-50 text-red-700"
                      }>{product.qualityInspectionStatus}</Badge>
                      <Button size="sm" variant="ghost" className="h-7">Edit</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rfqs">
            <Card>
              <CardHeader><h2 className="font-bold">RFQs for You</h2></CardHeader>
              <CardContent>
                {rfqs.filter(r => r.supplierId === supplier.id).map((rfq, idx) => (
                  <Link key={rfq.id} href={`/rfq/${rfq.id}`}>
                    <div className={`flex items-center justify-between py-3 ${idx < 4 ? 'border-b' : ''} hover:bg-gray-50 px-2 -mx-2 rounded-lg transition-colors`}>
                      <div>
                        <p className="text-sm font-semibold">{rfq.productName}</p>
                        <p className="text-xs text-muted-foreground">{rfq.buyerCompany} · {rfq.buyerCountry} · {rfq.quantity.toLocaleString()} {rfq.unit}</p>
                      </div>
                      <Badge variant="outline" className={
                        rfq.status === "won" ? "bg-green-50 text-green-700" :
                        rfq.status === "pending" ? "bg-yellow-50 text-yellow-700" :
                        rfq.status === "quoted" ? "bg-blue-50 text-blue-700" : "bg-gray-50"
                      }>{rfq.status}</Badge>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="inquiries">
            <Card>
              <CardHeader><h2 className="font-bold">Inquiry Inbox</h2></CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <MessageSquare className="mx-auto h-10 w-10 text-muted-foreground" />
                  <h3 className="mt-3 text-lg font-semibold">No new inquiries</h3>
                  <p className="text-sm text-muted-foreground">Buyer inquiries will appear here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <Card><CardContent className="p-6 text-center"><BarChart3 className="h-8 w-8 mx-auto text-primary mb-2" /><p className="text-2xl font-bold">{totalViews.toLocaleString()}</p><p className="text-sm text-muted-foreground">Total Product Views</p></CardContent></Card>
              <Card><CardContent className="p-6 text-center"><Activity className="h-8 w-8 mx-auto text-green-500 mb-2" /><p className="text-2xl font-bold">{totalInquiries}</p><p className="text-sm text-muted-foreground">Total Inquiries</p></CardContent></Card>
              <Card><CardContent className="p-6 text-center"><TrendingUp className="h-8 w-8 mx-auto text-purple-500 mb-2" /><p className="text-2xl font-bold">{(totalInquiries / Math.max(totalViews, 1) * 100).toFixed(1)}%</p><p className="text-sm text-muted-foreground">Conversion Rate</p></CardContent></Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}

export default function SupplierDashboardPage() {
  return (
    <Suspense fallback={<MainLayout><div className="flex items-center justify-center min-h-[60vh]"><p className="text-muted-foreground">Loading dashboard...</p></div></MainLayout>}>
      <SupplierDashboardContent />
    </Suspense>
  );
}
