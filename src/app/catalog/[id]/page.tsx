"use client";

import { useParams } from "next/navigation";
import { MainLayout } from "@/components/layout/MainLayout";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { products } from "@/lib/data/products";
import { suppliers } from "@/lib/data/suppliers";
import { useStore } from "@/lib/store";
import { toast } from "sonner";
import {
  ChevronRight, MapPin, Star, Heart, ShoppingCart, Shield,
  CheckCircle, XCircle, Download, FileText, MessageSquare,
  Truck, Factory, Award, Clock, Package, Ruler, Palette,
  Beaker, Scale, ClipboardCheck, Leaf, Building2, Users,
  Phone, Mail, Globe, Share2
} from "lucide-react";
import { useState } from "react";

export default function ProductDetailPage() {
  const params = useParams();
  const product = products.find(p => p.id === params.id);
  const { savedProducts, toggleSaveProduct, shortlistedProducts, toggleShortlistProduct } = useStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [showContactForm, setShowContactForm] = useState(false);

  if (!product) {
    return <MainLayout><div className="text-center py-20"><h2 className="text-2xl font-bold">Product not found</h2></div></MainLayout>;
  }

  const supplier = suppliers.find(s => s.id === product.supplierId);

  const specs = [
    { icon: Package, label: "MOQ", value: `${product.moq} pieces` },
    { icon: Ruler, label: "Material", value: product.material },
    { icon: Scale, label: "GSM", value: product.gsm },
    { icon: Ruler, label: "Size Range", value: product.sizeRange },
    { icon: Palette, label: "Colors", value: product.colors.map(c => c.name).join(", ") },
    { icon: Factory, label: "Production Capacity", value: product.productionCapacityPerMonth },
    { icon: Clock, label: "Lead Time", value: product.leadTime },
    { icon: ClipboardCheck, label: "Quality Inspection", value: product.qualityInspectionStatus === "passed" ? "Passed" : product.qualityInspectionStatus === "pending" ? "Pending" : "Failed" },
    { icon: Truck, label: "Shipping", value: product.availableShippingMethods.slice(0, 2).join(", ") },
    { icon: Award, label: "HS Code", value: product.hsCode },
  ];

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/catalog" className="hover:text-foreground">Catalog</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium truncate">{product.name}</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left - Images */}
          <div className="lg:col-span-2">
            <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 mb-3">
              <img src={product.images[selectedImage]?.url} alt={product.name} className="h-full w-full object-cover" />
            </div>
            <div className="flex gap-2">
              {product.images.map((img, idx) => (
                <button key={idx} onClick={() => setSelectedImage(idx)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${idx === selectedImage ? 'border-primary' : 'border-gray-200 hover:border-gray-300'}`}>
                  <img src={img.url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right - Info */}
          <div className="space-y-5">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <Badge variant="outline" className="mb-2">{product.category}</Badge>
                  <h1 className="text-2xl font-bold">{product.name}</h1>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button onClick={() => { toggleSaveProduct(product.id); toast.success(savedProducts.includes(product.id) ? "Removed" : "Saved"); }}
                    className="h-8 w-8 rounded-lg border flex items-center justify-center hover:bg-gray-50">
                    <Heart className={`h-4 w-4 ${savedProducts.includes(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
                  </button>
                  <button onClick={() => { toggleShortlistProduct(product.id); toast.success(shortlistedProducts.includes(product.id) ? "Removed from compare" : "Added to compare"); }}
                    className="h-8 w-8 rounded-lg border flex items-center justify-center hover:bg-gray-50">
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Price */}
              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl font-bold text-primary">${product.wholesalePrice.toFixed(2)}</span>
                <span className="text-sm text-muted-foreground">/ piece</span>
                {product.wholesalePriceRange && (
                  <span className="text-sm text-muted-foreground">
                    (Range: ${product.wholesalePriceRange.min} - ${product.wholesalePriceRange.max})
                  </span>
                )}
              </div>

              {/* Supplier Info */}
              <Link href={`/suppliers/${product.supplierId}`} className="mt-4 flex items-center gap-3 rounded-lg border p-3 hover:bg-gray-50 transition-colors">
                <img src={product.supplierLogo} alt="" className="h-10 w-10 rounded-lg" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{product.supplierName}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" /> {product.countryOfOrigin}
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 ml-1" /> {product.supplierRating}
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-2">
              {product.exportReady && (
                <div className="flex items-center gap-2 rounded-lg bg-green-50 p-2.5 text-xs text-green-700">
                  <CheckCircle className="h-4 w-4" /> Export Ready
                </div>
              )}
              {product.oemAvailable && (
                <div className="flex items-center gap-2 rounded-lg bg-blue-50 p-2.5 text-xs text-blue-700">
                  <CheckCircle className="h-4 w-4" /> OEM Available
                </div>
              )}
              {product.odmAvailable && (
                <div className="flex items-center gap-2 rounded-lg bg-purple-50 p-2.5 text-xs text-purple-700">
                  <CheckCircle className="h-4 w-4" /> ODM Available
                </div>
              )}
              {product.sampleAvailable && (
                <div className="flex items-center gap-2 rounded-lg bg-amber-50 p-2.5 text-xs text-amber-700">
                  <Beaker className="h-4 w-4" /> Samples Available
                </div>
              )}
              {product.sustainabilityCompliance && (
                <div className="flex items-center gap-2 rounded-lg bg-emerald-50 p-2.5 text-xs text-emerald-700">
                  <Leaf className="h-4 w-4" /> Sustainable
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-2.5">
              <Link href={`/rfq/new?product=${product.id}`}>
                <Button className="w-full h-11 text-sm">
                  <FileText className="h-4 w-4 mr-2" /> Request Quotation (RFQ)
                </Button>
              </Link>
              <Button variant="outline" className="w-full h-11" onClick={() => setShowContactForm(!showContactForm)}>
                <MessageSquare className="h-4 w-4 mr-2" /> Send Inquiry
              </Button>
              <Button variant="outline" className="w-full h-11">
                <Download className="h-4 w-4 mr-2" /> Download Product Sheet
              </Button>
            </div>

            {showContactForm && (
              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-4 space-y-3">
                  <h3 className="text-sm font-semibold">Send Inquiry to {product.supplierName}</h3>
                  <textarea className="w-full min-h-[100px] rounded-lg border p-3 text-sm" placeholder="Tell the supplier about your requirements... I'm interested in this product. Please share MOQ pricing and lead time." />
                  <div className="grid grid-cols-2 gap-2">
                    <input className="rounded-lg border px-3 py-2 text-sm" placeholder="Your name" />
                    <input className="rounded-lg border px-3 py-2 text-sm" placeholder="Your email" />
                  </div>
                  <Button className="w-full" onClick={() => { toast.success("Inquiry sent successfully!"); setShowContactForm(false); }}>
                    Send Inquiry
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Certifications */}
            <div>
              <h3 className="text-sm font-semibold mb-2">Certifications</h3>
              <div className="flex flex-wrap gap-1.5">
                {product.certifications.map(cert => (
                  <Badge key={cert} variant="outline" className="bg-green-50 text-green-700 border-green-200">{cert}</Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Product Specifications */}
        <div className="mt-10">
          <h2 className="text-xl font-bold mb-4">Product Specifications</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {specs.map((spec) => (
              <div key={spec.label} className="flex items-center gap-3 rounded-lg border p-3">
                <spec.icon className="h-5 w-5 text-primary shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{spec.label}</p>
                  <p className="text-sm font-medium truncate">{spec.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-3">Product Description</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
        </div>

        {/* Payment & Shipping */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2">Payment Terms</h3>
              <ul className="space-y-1.5">
                {product.paymentTerms.map(term => (
                  <li key={term} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0" /> {term}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2">Shipping Methods</h3>
              <ul className="space-y-1.5">
                {product.availableShippingMethods.map(method => (
                  <li key={method} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Truck className="h-3.5 w-3.5 text-blue-500 shrink-0" /> {method}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Supplier Profile Card */}
        {supplier && (
          <div className="mt-8">
            <h2 className="text-xl font-bold mb-4">About the Supplier</h2>
            <Card className="overflow-hidden">
              <div className="relative h-32 bg-gradient-to-r from-primary/10 to-primary/5">
                <img src={supplier.coverImage} alt="" className="h-full w-full object-cover opacity-40" />
              </div>
              <CardContent className="relative -mt-12 px-6 pb-6">
                <div className="flex items-end gap-4 mb-4">
                  <img src={supplier.logo} alt={supplier.companyName} className="h-20 w-20 rounded-xl border-2 border-white shadow-sm bg-white" />
                  <div className="pb-1">
                    <h3 className="font-bold text-lg">{supplier.companyName}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" /> {supplier.city}, {supplier.country}
                    </div>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="flex items-center gap-2 text-sm"><Building2 className="h-4 w-4 text-muted-foreground" /> {supplier.yearsInBusiness} years in business</div>
                  <div className="flex items-center gap-2 text-sm"><Users className="h-4 w-4 text-muted-foreground" /> {supplier.employeeCount} employees</div>
                  <div className="flex items-center gap-2 text-sm"><Factory className="h-4 w-4 text-muted-foreground" /> {supplier.factorySize} factory</div>
                  <div className="flex items-center gap-2 text-sm"><Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /> {supplier.rating} rating ({supplier.totalOrders} orders)</div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {supplier.certifications.map(cert => (
                    <Badge key={cert} variant="outline" className="bg-green-50 text-green-700 border-green-200">{cert}</Badge>
                  ))}
                </div>
                <div className="mt-4 flex gap-2">
                  <Link href={`/suppliers/${supplier.id}`}>
                    <Button size="sm" variant="outline">View Profile</Button>
                  </Link>
                  <Button size="sm" variant="outline" onClick={() => toast.success("Supplier saved!")}>
                    <Heart className="h-4 w-4 mr-1" /> Save Supplier
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
