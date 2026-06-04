"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { MainLayout } from "@/components/layout/MainLayout";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { suppliers } from "@/lib/data/suppliers";
import { products } from "@/lib/data/products";
import { useStore } from "@/lib/store";
import { toast } from "sonner";
import {
  ChevronRight, MapPin, Star, Heart, Shield, Award, Factory, Users,
  Globe, Phone, Mail, Clock, CheckCircle, Package, FileText,
  BarChart3, Building2, ExternalLink, MessageSquare
} from "lucide-react";

export default function SupplierProfilePage() {
  const params = useParams();
  const supplier = suppliers.find(s => s.id === params.id);
  const { savedSuppliers, toggleSaveSupplier } = useStore();
  const [showMessageForm, setShowMessageForm] = useState(false);

  if (!supplier) {
    return <MainLayout><div className="text-center py-20"><h2 className="text-2xl font-bold">Supplier not found</h2></div></MainLayout>;
  }

  const supplierProducts = products.filter(p => p.supplierId === supplier.id);

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/suppliers" className="hover:text-foreground">Suppliers</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium">{supplier.companyName}</span>
        </div>

        {/* Cover & Logo */}
        <div className="relative h-48 sm:h-64 rounded-xl overflow-hidden bg-gradient-to-r from-primary/20 to-primary/5 mb-6">
          <img src={supplier.coverImage} alt="" className="h-full w-full object-cover opacity-40" />
        </div>
        <div className="relative -mt-20 mb-8 flex items-end gap-4 px-2">
          <img src={supplier.logo} alt={supplier.companyName} className="h-24 w-24 rounded-2xl border-4 border-white shadow-sm bg-white" />
          <div className="pb-2 flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h1 className="text-2xl font-bold">{supplier.companyName}</h1>
                <div className="flex flex-wrap items-center gap-2 mt-1 text-sm text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" /> {supplier.city}, {supplier.country}
                  <span>·</span>
                  <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" /> {supplier.rating}
                  <span>·</span>
                  <span className="text-green-600">{supplier.responseRate}% response rate</span>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <Button variant="outline" size="sm" onClick={() => { toggleSaveSupplier(supplier.id); toast.success(savedSuppliers.includes(supplier.id) ? "Removed" : "Supplier saved"); }}>
                  <Heart className={`h-4 w-4 mr-1 ${savedSuppliers.includes(supplier.id) ? 'fill-red-500 text-red-500' : ''}`} />
                  {savedSuppliers.includes(supplier.id) ? "Saved" : "Save"}
                </Button>
                <Button variant="outline" size="sm" onClick={() => setShowMessageForm(true)}>
                  <MessageSquare className="h-4 w-4 mr-1" /> Contact
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            <Card>
              <CardContent className="p-5">
                <h2 className="text-lg font-bold mb-3">Company Overview</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{supplier.description}</p>
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="text-center p-3 rounded-lg bg-gray-50"><p className="text-xl font-bold">{supplier.yearsInBusiness}</p><p className="text-xs text-muted-foreground">Years in Business</p></div>
                  <div className="text-center p-3 rounded-lg bg-gray-50"><p className="text-xl font-bold">{supplier.employeeCount.toLocaleString()}</p><p className="text-xs text-muted-foreground">Employees</p></div>
                  <div className="text-center p-3 rounded-lg bg-gray-50"><p className="text-xl font-bold">{supplier.totalProducts}</p><p className="text-xs text-muted-foreground">Products</p></div>
                  <div className="text-center p-3 rounded-lg bg-gray-50"><p className="text-xl font-bold">{supplier.totalOrders.toLocaleString()}+</p><p className="text-xs text-muted-foreground">Orders Completed</p></div>
                </div>
              </CardContent>
            </Card>

            {/* Company Details */}
            <Card>
              <CardContent className="p-5">
                <h2 className="text-lg font-bold mb-4">Company Details</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    { icon: Building2, label: "Business Type", value: supplier.businessType },
                    { icon: Factory, label: "Factory Size", value: supplier.factorySize },
                    { icon: MapPin, label: "Factory Location", value: supplier.factoryLocation },
                    { icon: Users, label: "Employee Count", value: `${supplier.employeeCount.toLocaleString()} people` },
                    { icon: Globe, label: "Main Export Markets", value: supplier.mainExportMarkets.join(", ") },
                    { icon: Package, label: "Production Capacity", value: supplier.productionCapacity },
                    { icon: Award, label: "Year Established", value: String(supplier.yearEstablished) },
                    { icon: BarChart3, label: "Monthly Revenue", value: supplier.monthlyRevenue },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2 text-sm">
                      <item.icon className="h-4 w-4 text-primary shrink-0" />
                      <span className="text-muted-foreground">{item.label}:</span>
                      <span className="font-medium truncate">{item.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Certifications & Badges */}
            <Card>
              <CardContent className="p-5">
                <h2 className="text-lg font-bold mb-3">Certifications & Badges</h2>
                <div className="flex flex-wrap gap-2 mb-4">
                  {supplier.certifications.map(cert => (
                    <Badge key={cert} variant="outline" className="bg-green-50 text-green-700 border-green-200 text-xs py-1.5">{cert}</Badge>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {supplier.verifiedSupplier && <Badge className="bg-amber-500 text-white text-xs"><Award className="h-3 w-3 mr-1" /> Verified Supplier</Badge>}
                  {supplier.tradeAssurance && <Badge className="bg-emerald-500 text-white text-xs"><Shield className="h-3 w-3 mr-1" /> Trade Assurance</Badge>}
                  {supplier.oemCapability && <Badge variant="secondary">OEM Available</Badge>}
                  {supplier.odmCapability && <Badge variant="secondary">ODM Available</Badge>}
                </div>
              </CardContent>
            </Card>

            {/* Products */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">Products ({supplierProducts.length})</h2>
                <Link href={`/catalog?supplier=${supplier.id}`} className="text-sm text-primary hover:underline">View All</Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {supplierProducts.slice(0, 4).map(product => (
                  <Link key={product.id} href={`/catalog/${product.id}`}>
                    <Card className="border-0 shadow-sm hover:shadow-md transition-all overflow-hidden">
                      <div className="flex gap-3 p-3">
                        <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                          <img src={product.images[0]?.url} alt={product.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold line-clamp-1">{product.name}</h3>
                          <p className="text-xs text-muted-foreground mt-0.5">{product.category}</p>
                          <p className="text-sm font-bold text-primary mt-1">${product.wholesalePrice.toFixed(2)}/pc</p>
                          <p className="text-xs text-muted-foreground">MOQ: {product.moq} pcs</p>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <Card>
              <CardContent className="p-5 space-y-4">
                <h3 className="font-semibold">Contact Information</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-muted-foreground" /> {supplier.contactPhone}</div>
                  <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-muted-foreground" /> {supplier.contactEmail}</div>
                  <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-muted-foreground" /> {supplier.city}, {supplier.country}</div>
                  {supplier.website && (
                    <a href={supplier.website} target="_blank" className="flex items-center gap-2 text-primary hover:underline">
                      <ExternalLink className="h-4 w-4" /> Visit Website
                    </a>
                  )}
                </div>
                <Button className="w-full" onClick={() => setShowMessageForm(true)}>
                  <MessageSquare className="h-4 w-4 mr-2" /> Send Inquiry
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardContent className="p-5 space-y-3">
                <h3 className="font-semibold">Quick Stats</h3>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-sm"><span className="text-muted-foreground">Response Rate</span><span className="font-medium">{supplier.responseRate}%</span></div>
                  <div className="flex items-center justify-between text-sm"><span className="text-muted-foreground">Response Time</span><span className="font-medium">⏱ {supplier.responseTime}</span></div>
                  <div className="flex items-center justify-between text-sm"><span className="text-muted-foreground">Member Since</span><span className="font-medium">{supplier.memberSince}</span></div>
                  <div className="flex items-center justify-between text-sm"><span className="text-muted-foreground">Minimum Order</span><span className="font-medium">{supplier.minimumOrder}</span></div>
                  <div className="flex items-center justify-between text-sm"><span className="text-muted-foreground">Payment Terms</span><span className="font-medium text-xs">{supplier.acceptedPaymentTerms.slice(0, 2).join(", ")}</span></div>
                </div>
              </CardContent>
            </Card>

            {/* Main Export Markets */}
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold mb-3">Export Markets</h3>
                <div className="flex flex-wrap gap-1.5">
                  {supplier.mainExportMarkets.map(market => (
                    <Badge key={market} variant="secondary" className="text-xs">{market}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Message Form Modal */}
        {showMessageForm && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setShowMessageForm(false)}>
            <Card className="w-full max-w-md" onClick={e => e.stopPropagation()}>
              <CardContent className="p-6 space-y-4">
                <h3 className="font-semibold text-lg">Send Inquiry to {supplier.companyName}</h3>
                <textarea className="w-full min-h-[120px] rounded-lg border p-3 text-sm" placeholder="Describe your requirements... I'm interested in sourcing products from your company. Please share your catalog and MOQ pricing." />
                <div className="grid gap-3">
                  <input className="rounded-lg border px-3 py-2 text-sm" placeholder="Your Full Name" />
                  <input className="rounded-lg border px-3 py-2 text-sm" placeholder="Your Email" />
                  <input className="rounded-lg border px-3 py-2 text-sm" placeholder="Your Phone (optional)" />
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={() => { toast.success("Inquiry sent!"); setShowMessageForm(false); }}>Send Inquiry</Button>
                  <Button variant="outline" onClick={() => setShowMessageForm(false)}>Cancel</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
