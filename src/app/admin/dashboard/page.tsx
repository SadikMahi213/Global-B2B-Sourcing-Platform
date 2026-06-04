"use client";

import { MainLayout } from "@/components/layout/MainLayout";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { products } from "@/lib/data/products";
import { suppliers } from "@/lib/data/suppliers";
import { rfqs } from "@/lib/data/rfqs";
import { toast } from "sonner";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Shield, Users, Store, Package, FileText, BarChart3,
  CheckCircle, XCircle, AlertCircle, TrendingUp, ChevronRight,
  UserCheck, Clock, Eye, MessageSquare, DollarSign
} from "lucide-react";

function AdminDashboardContent() {
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get("tab") || "overview";

  const totalUsers = 12580;
  const totalSuppliers = suppliers.length;
  const totalProducts = products.length;
  const activeRfqs = rfqs.filter(r => r.status === "pending" || r.status === "quoted").length;
  const pendingVerification = suppliers.filter(s => !s.verifiedSupplier).length;

  const stats = [
    { label: "Total Users", value: totalUsers.toLocaleString(), icon: Users, change: "+18%", color: "text-blue-600" },
    { label: "Suppliers", value: totalSuppliers, icon: Store, change: "+5%", color: "text-green-600" },
    { label: "Products", value: totalProducts, icon: Package, change: "+12%", color: "text-purple-600" },
    { label: "Active RFQs", value: activeRfqs, icon: FileText, change: "+23%", color: "text-orange-600" },
    { label: "Pending Verification", value: pendingVerification, icon: AlertCircle, change: "-2%", color: "text-red-600" },
    { label: "Revenue (QTD)", value: "$2.4M", icon: DollarSign, change: "+15%", color: "text-emerald-600" },
  ];

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">Platform Management</p>
          </div>
          <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
            <Shield className="h-3 w-3 mr-1" /> Admin
          </Badge>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
          {stats.map(stat => (
            <Card key={stat.label} className="border-0 shadow-sm">
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  <Badge variant="secondary" className="text-[9px] bg-green-50 text-green-700">{stat.change}</Badge>
                </div>
                <p className="text-lg font-bold mt-1">{stat.value}</p>
                <p className="text-[10px] text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue={defaultTab} className="space-y-6">
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="suppliers">Suppliers</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="rfqs">RFQs</TabsTrigger>
            <TabsTrigger value="verification">Verification</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Recent Suppliers */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <h2 className="font-bold">Recent Suppliers</h2>
                  <Link href="/admin/dashboard?tab=suppliers" className="text-xs text-primary hover:underline">View All</Link>
                </CardHeader>
                <CardContent className="space-y-2">
                  {suppliers.slice(0, 5).map(s => (
                    <div key={s.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
                      <img src={s.logo} alt="" className="h-8 w-8 rounded-lg" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{s.companyName}</p>
                        <p className="text-xs text-muted-foreground">{s.country} · {s.mainCategories.slice(0, 2).join(", ")}</p>
                      </div>
                      <Badge variant="outline" className={s.verifiedSupplier ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"}>
                        {s.verifiedSupplier ? "Verified" : "Pending"}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent RFQs */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <h2 className="font-bold">Recent RFQs</h2>
                  <Link href="/admin/dashboard?tab=rfqs" className="text-xs text-primary hover:underline">View All</Link>
                </CardHeader>
                <CardContent className="space-y-2">
                  {rfqs.slice(0, 5).map(rfq => (
                    <div key={rfq.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50">
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{rfq.productName}</p>
                        <p className="text-xs text-muted-foreground">{rfq.buyerCompany} → {rfq.supplierName}</p>
                      </div>
                      <Badge variant="outline" className={
                        rfq.status === "won" ? "bg-green-50 text-green-700" :
                        rfq.status === "pending" ? "bg-yellow-50 text-yellow-700" :
                        rfq.status === "quoted" ? "bg-blue-50 text-blue-700" : "bg-gray-50"
                      }>{rfq.status}</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Platform Stats */}
            <Card>
              <CardHeader><h2 className="font-bold">Platform Health</h2></CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="text-center p-3 rounded-lg bg-gray-50"><CheckCircle className="h-5 w-5 mx-auto text-green-500" /><p className="text-lg font-bold mt-1">99.9%</p><p className="text-xs text-muted-foreground">Uptime</p></div>
                  <div className="text-center p-3 rounded-lg bg-gray-50"><Eye className="h-5 w-5 mx-auto text-blue-500" /><p className="text-lg font-bold mt-1">45.2K</p><p className="text-xs text-muted-foreground">Today's Views</p></div>
                  <div className="text-center p-3 rounded-lg bg-gray-50"><MessageSquare className="h-5 w-5 mx-auto text-purple-500" /><p className="text-lg font-bold mt-1">128</p><p className="text-xs text-muted-foreground">New Inquiries</p></div>
                  <div className="text-center p-3 rounded-lg bg-gray-50"><TrendingUp className="h-5 w-5 mx-auto text-emerald-500" /><p className="text-lg font-bold mt-1">24.5%</p><p className="text-xs text-muted-foreground">Growth Rate</p></div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader><h2 className="font-bold">User Management</h2></CardHeader>
              <CardContent>
                <div className="rounded-lg border">
                  {[
                    { name: "Sarah Chen", email: "sarah@fashionbuyer.com", role: "Buyer", status: "Active", joined: "Jan 2025" },
                    { name: "James Okafor", email: "james@africanstyles.com", role: "Buyer", status: "Active", joined: "Feb 2025" },
                    { name: "Maria Gonzalez", email: "maria@modaeuropa.com", role: "Buyer", status: "Active", joined: "Mar 2025" },
                    { name: "Mohammad Rahman", email: "m.rahman@dhakagarments.com", role: "Supplier", status: "Verified", joined: "Jan 2015" },
                    { name: "Li Wei", email: "liwei@shanghaitextile.cn", role: "Supplier", status: "Verified", joined: "Jan 2014" },
                    { name: "Admin User", email: "admin@fashionmarketplace.com", role: "Admin", status: "Active", joined: "Jan 2024" },
                  ].map((user, idx) => (
                    <div key={idx} className={`flex items-center justify-between p-3 ${idx < 5 ? 'border-b' : ''}`}>
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold">
                          {user.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-[10px]">{user.role}</Badge>
                        <Badge variant="outline" className={
                          user.status === "Active" || user.status === "Verified" ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"
                        }>{user.status}</Badge>
                        <Button size="sm" variant="ghost" className="h-7">Manage</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="suppliers">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <h2 className="font-bold">Supplier Management</h2>
                <Badge>{suppliers.length} suppliers</Badge>
              </CardHeader>
              <CardContent>
                <div className="space-y-1">
                  {suppliers.map(s => (
                    <div key={s.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <img src={s.logo} alt="" className="h-8 w-8 rounded-lg" />
                        <div>
                          <p className="text-sm font-medium">{s.companyName}</p>
                          <p className="text-xs text-muted-foreground">{s.country} · {s.totalProducts} products · {s.totalOrders.toLocaleString()} orders</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className={s.verifiedSupplier ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"}>
                          {s.verifiedSupplier ? "Verified" : "Unverified"}
                        </Badge>
                        <Button size="sm" variant="ghost" className="h-7">View</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products">
            <Card>
              <CardHeader><h2 className="font-bold">Product Moderation</h2></CardHeader>
              <CardContent>
                {products.filter(p => p.qualityInspectionStatus !== "passed").length === 0 ? (
                  <div className="text-center py-8">
                    <CheckCircle className="mx-auto h-10 w-10 text-green-500" />
                    <h3 className="mt-2 font-semibold">All products are approved</h3>
                    <p className="text-xs text-muted-foreground">No products pending review</p>
                  </div>
                ) : (
                  products.filter(p => p.qualityInspectionStatus !== "passed").map(p => (
                    <div key={p.id} className="flex items-center justify-between p-3 border-b">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded bg-gray-100 overflow-hidden"><img src={p.images[0]?.url} alt="" className="h-full w-full object-cover" /></div>
                        <div><p className="text-sm font-medium">{p.name}</p><p className="text-xs text-muted-foreground">{p.supplierName}</p></div>
                      </div>
                      <Badge variant="outline" className="bg-yellow-50 text-yellow-700">Pending Review</Badge>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rfqs">
            <Card>
              <CardHeader><h2 className="font-bold">All RFQs ({rfqs.length})</h2></CardHeader>
              <CardContent>
                <div className="space-y-1">
                  {rfqs.map(rfq => (
                    <Link key={rfq.id} href={`/rfq/${rfq.id}`}>
                      <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50">
                        <div>
                          <p className="text-sm font-medium">{rfq.productName}</p>
                          <p className="text-xs text-muted-foreground">{rfq.buyerCompany} → {rfq.supplierName}</p>
                        </div>
                        <Badge variant="outline" className={
                          rfq.status === "won" ? "bg-green-50 text-green-700" :
                          rfq.status === "pending" ? "bg-yellow-50 text-yellow-700" :
                          rfq.status === "quoted" ? "bg-blue-50 text-blue-700" : "bg-gray-50"
                        }>{rfq.status}</Badge>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="verification">
            <Card>
              <CardHeader><h2 className="font-bold">Verification Requests</h2></CardHeader>
              <CardContent>
                {suppliers.filter(s => !s.verifiedSupplier).length === 0 ? (
                  <div className="text-center py-8">
                    <UserCheck className="mx-auto h-10 w-10 text-green-500" />
                    <h3 className="mt-2 font-semibold">All suppliers verified</h3>
                  </div>
                ) : (
                  suppliers.filter(s => !s.verifiedSupplier).map(s => (
                    <div key={s.id} className="flex items-center justify-between p-3 border-b">
                      <div>
                        <p className="text-sm font-medium">{s.companyName}</p>
                        <p className="text-xs text-muted-foreground">{s.country} · {s.yearsInBusiness} years in business</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => toast.success(`${s.companyName} verified!`)}>
                          <CheckCircle className="h-3.5 w-3.5 mr-1" /> Approve
                        </Button>
                        <Button size="sm" variant="outline" className="text-red-600" onClick={() => toast.error("Rejected")}>
                          <XCircle className="h-3.5 w-3.5 mr-1" /> Reject
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<MainLayout><div className="flex items-center justify-center min-h-[60vh]"><p className="text-muted-foreground">Loading dashboard...</p></div></MainLayout>}>
      <AdminDashboardContent />
    </Suspense>
  );
}
