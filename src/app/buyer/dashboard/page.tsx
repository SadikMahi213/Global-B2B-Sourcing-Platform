"use client";

import { MainLayout } from "@/components/layout/MainLayout";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useStore } from "@/lib/store";
import { products } from "@/lib/data/products";
import { suppliers } from "@/lib/data/suppliers";
import { rfqs } from "@/lib/data/rfqs";
import { toast } from "sonner";
import { Heart, ShoppingBag, FileText, MessageSquare, Star, MapPin, TrendingUp, Clock, Plus, ChevronRight, Package, Store, Search, Trash2 } from "lucide-react";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function BuyerDashboardContent() {
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get("tab") || "overview";
  const { savedProducts, toggleSaveProduct, savedSuppliers, toggleSaveSupplier, shortlistedProducts } = useStore();

  const savedItems = products.filter(p => savedProducts.includes(p.id));
  const shortlisted = products.filter(p => shortlistedProducts.includes(p.id));
  const savedSups = suppliers.filter(s => savedSuppliers.includes(s.id));
  const myRfqs = rfqs.filter(r => r.buyerId === "user-001" || r.buyerId === "user-002" || r.buyerId === "user-003");

  const buyerStats = [
    { label: "Saved Products", value: savedProducts.length, icon: Heart, color: "text-red-500" },
    { label: "Saved Suppliers", value: savedSuppliers.length, icon: Store, color: "text-blue-500" },
    { label: "Active RFQs", value: myRfqs.filter(r => r.status === "pending" || r.status === "quoted" || r.status === "negotiating").length, icon: FileText, color: "text-purple-500" },
    { label: "Shortlisted", value: shortlistedProducts.length, icon: Star, color: "text-amber-500" },
  ];

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Welcome */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Buyer Dashboard</h1>
          <p className="text-sm text-muted-foreground">Manage your sourcing activities</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {buyerStats.map(stat => (
            <Card key={stat.label} className="border-0 shadow-sm">
              <CardContent className="p-4 flex items-center gap-3">
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue={defaultTab} className="space-y-6">
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="saved">Saved Products</TabsTrigger>
            <TabsTrigger value="shortlisted">Shortlisted</TabsTrigger>
            <TabsTrigger value="suppliers">Saved Suppliers</TabsTrigger>
            <TabsTrigger value="rfqs">My RFQs</TabsTrigger>
            <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader><h2 className="font-bold">Recent RFQ Activity</h2></CardHeader>
              <CardContent>
                {myRfqs.slice(0, 5).map((rfq, idx) => (
                  <Link key={rfq.id} href={`/rfq/${rfq.id}`}>
                    <div className={`flex items-center justify-between py-3 ${idx < 4 ? 'border-b' : ''} hover:bg-gray-50 px-2 -mx-2 rounded-lg transition-colors`}>
                      <div>
                        <p className="text-sm font-semibold">{rfq.productName}</p>
                        <p className="text-xs text-muted-foreground">{rfq.supplierName} · {rfq.quantity.toLocaleString()} pcs</p>
                      </div>
                      <Badge variant="outline" className={
                        rfq.status === "won" ? "bg-green-50 text-green-700" :
                        rfq.status === "pending" ? "bg-yellow-50 text-yellow-700" :
                        rfq.status === "quoted" ? "bg-blue-50 text-blue-700" : "bg-gray-50"
                      }>{rfq.status}</Badge>
                    </div>
                  </Link>
                ))}
                {myRfqs.length === 0 && <p className="text-sm text-muted-foreground py-4 text-center">No RFQs yet</p>}
              </CardContent>
            </Card>

            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/catalog">
                <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0 hover:shadow-lg transition-shadow">
                  <CardContent className="p-5 flex items-center justify-between">
                    <div><p className="text-lg font-bold">Browse Products</p><p className="text-sm text-white/80">500K+ products to source</p></div>
                    <Search className="h-8 w-8 text-white/60" />
                  </CardContent>
                </Card>
              </Link>
              <Link href="/rfq/new">
                <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0 hover:shadow-lg transition-shadow">
                  <CardContent className="p-5 flex items-center justify-between">
                    <div><p className="text-lg font-bold">Post RFQ</p><p className="text-sm text-white/80">Get quotes from suppliers</p></div>
                    <Plus className="h-8 w-8 text-white/60" />
                  </CardContent>
                </Card>
              </Link>
            </div>
          </TabsContent>

          <TabsContent value="saved">
            {savedItems.length === 0 ? (
              <div className="text-center py-12">
                <Heart className="mx-auto h-10 w-10 text-muted-foreground" />
                <h3 className="mt-3 text-lg font-semibold">No saved products</h3>
                <p className="text-sm text-muted-foreground">Browse catalog and save products you&apos;re interested in</p>
                <Link href="/catalog"><Button className="mt-4"><Search className="h-4 w-4 mr-1" /> Browse Products</Button></Link>
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {savedItems.map(product => (
                  <Link key={product.id} href={`/catalog/${product.id}`}>
                    <Card className="group border-0 shadow-sm hover:shadow-md transition-all overflow-hidden">
                      <div className="relative aspect-[4/3] bg-gray-100">
                        <img src={product.images[0]?.url} alt={product.name} className="h-full w-full object-cover" />
                        <button onClick={(e) => { e.preventDefault(); toggleSaveProduct(product.id); toast.success("Removed"); }}
                          className="absolute top-2 right-2 h-7 w-7 rounded-full bg-white/80 flex items-center justify-center">
                          <Heart className="h-3.5 w-3.5 fill-red-500 text-red-500" />
                        </button>
                      </div>
                      <CardContent className="p-3">
                        <h3 className="text-sm font-semibold line-clamp-1">{product.name}</h3>
                        <p className="text-xs text-muted-foreground">{product.supplierName}</p>
                        <div className="mt-1 text-sm font-bold text-primary">${product.wholesalePrice.toFixed(2)}/pc</div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="shortlisted">
            {shortlisted.length === 0 ? (
              <div className="text-center py-12">
                <Star className="mx-auto h-10 w-10 text-muted-foreground" />
                <h3 className="mt-3 text-lg font-semibold">No products shortlisted</h3>
                <p className="text-sm text-muted-foreground">Shortlist products to compare them side by side</p>
                <Link href="/catalog"><Button className="mt-4">Browse Products</Button></Link>
              </div>
            ) : (
              <div className="space-y-3">
                {shortlisted.map(product => (
                  <Card key={product.id} className="border-0 shadow-sm">
                    <div className="flex items-center gap-4 p-3">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                        <img src={product.images[0]?.url} alt={product.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold">{product.name}</h3>
                        <p className="text-xs text-muted-foreground">{product.supplierName} · {product.countryOfOrigin}</p>
                        <p className="text-sm font-bold text-primary mt-0.5">${product.wholesalePrice.toFixed(2)}/pc</p>
                      </div>
                      <div className="flex gap-1">
                        <Link href="/comparison"><Button size="sm" variant="outline">Compare</Button></Link>
                        <button onClick={() => { useStore.getState().toggleShortlistProduct(product.id); toast.success("Removed"); }}
                          className="h-8 w-8 rounded-lg border flex items-center justify-center hover:bg-gray-50"><Trash2 className="h-4 w-4 text-muted-foreground" /></button>
                      </div>
                    </div>
                  </Card>
                ))}
                <Link href="/comparison"><Button className="w-full"><Star className="h-4 w-4 mr-1" /> Compare All ({shortlisted.length})</Button></Link>
              </div>
            )}
          </TabsContent>

          <TabsContent value="suppliers">
            {savedSups.length === 0 ? (
              <div className="text-center py-12">
                <Store className="mx-auto h-10 w-10 text-muted-foreground" />
                <h3 className="mt-3 text-lg font-semibold">No saved suppliers</h3>
                <p className="text-sm text-muted-foreground">Browse the supplier directory and save suppliers</p>
                <Link href="/suppliers"><Button className="mt-4">Browse Suppliers</Button></Link>
              </div>
            ) : (
              <div className="space-y-3">
                {savedSups.map(supplier => (
                  <Link key={supplier.id} href={`/suppliers/${supplier.id}`}>
                    <Card className="border-0 shadow-sm hover:shadow-md transition-all">
                      <CardContent className="p-4 flex items-center gap-4">
                        <img src={supplier.logo} alt={supplier.companyName} className="h-12 w-12 rounded-xl shrink-0" />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-sm">{supplier.companyName}</h3>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <MapPin className="h-3 w-3" /> {supplier.city}, {supplier.country}
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 ml-1" /> {supplier.rating}
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="rfqs">
            <div className="space-y-3">
              <div className="flex justify-end">
                <Link href="/rfq/new"><Button size="sm"><Plus className="h-4 w-4 mr-1" /> New RFQ</Button></Link>
              </div>
              {myRfqs.map((rfq, idx) => (
                <Link key={rfq.id} href={`/rfq/${rfq.id}`}>
                  <Card className="border-0 shadow-sm hover:shadow-md transition-all">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-sm">{rfq.productName}</h3>
                          <p className="text-xs text-muted-foreground">{rfq.supplierName} · {rfq.quantity.toLocaleString()} {rfq.unit}</p>
                        </div>
                        <Badge variant="outline" className={
                          rfq.status === "won" ? "bg-green-50 text-green-700 border-green-200" :
                          rfq.status === "pending" ? "bg-yellow-50 text-yellow-700 border-yellow-200" :
                          rfq.status === "quoted" ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-gray-50"
                        }>{rfq.status}</Badge>
                      </div>
                      <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                        <span>🎯 ${rfq.targetPrice}/{rfq.unit}</span>
                        <span>📦 {rfq.deliveryCountry}</span>
                        <span>📅 {new Date(rfq.createdAt).toLocaleDateString()}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="inquiries">
            <div className="text-center py-12">
              <MessageSquare className="mx-auto h-10 w-10 text-muted-foreground" />
              <h3 className="mt-3 text-lg font-semibold">No inquiries yet</h3>
              <p className="text-sm text-muted-foreground">Your inquiries to suppliers will appear here</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}

export default function BuyerDashboardPage() {
  return (
    <Suspense fallback={<MainLayout><div className="flex items-center justify-center min-h-[60vh]"><p className="text-muted-foreground">Loading dashboard...</p></div></MainLayout>}>
      <BuyerDashboardContent />
    </Suspense>
  );
}
