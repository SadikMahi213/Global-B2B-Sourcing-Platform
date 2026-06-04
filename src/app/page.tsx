"use client";

import { MainLayout } from "@/components/layout/MainLayout";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useStore } from "@/lib/store";
import { products } from "@/lib/data/products";
import { suppliers } from "@/lib/data/suppliers";
import { rfqs } from "@/lib/data/rfqs";
import {
  Search, Shield, Globe, Package, Truck, Star, TrendingUp,
  ArrowRight, CheckCircle, Factory, Users, Building2, BarChart3,
  ChevronRight, MapPin, Award, Clock, HeadphonesIcon
} from "lucide-react";

const stats = [
  { icon: Factory, value: "30,000+", label: "Verified Suppliers" },
  { icon: Package, value: "500K+", label: "Products Listed" },
  { icon: Globe, value: "150+", label: "Countries Served" },
  { icon: Users, value: "120K+", label: "Active Buyers" },
];

const features = [
  { icon: Shield, title: "Trade Assurance", desc: "Protected payments and quality guaranteed on every order" },
  { icon: Truck, title: "Global Logistics", desc: "End-to-end shipping solutions from factory to doorstep" },
  { icon: Search, title: "Smart Sourcing", desc: "AI-powered matching to find the perfect supplier" },
  { icon: HeadphonesIcon, title: "24/7 Support", desc: "Dedicated account managers for every buyer" },
];

const testimonials = [
  { name: "James Okafor", company: "African Styles Importers", text: "FashionMall connected us with premium Bangladeshi manufacturers. Our sourcing costs dropped 35%." },
  { name: "Maria Gonzalez", company: "Moda Europa S.L.", text: "The RFQ system streamlined our procurement. We found reliable Turkish suppliers in days, not months." },
  { name: "David Kim", company: "Fashion Forward Inc", text: "As a US buyer, the trade assurance and quality inspection gave us complete confidence in new suppliers." },
];

export default function HomePage() {
  const { searchQuery, setSearchQuery, currentRole } = useStore();
  const featuredProducts = products.filter(p => p.featured).slice(0, 8);
  const featuredSuppliers = suppliers.filter(s => s.verifiedSupplier).slice(0, 6);
  const stockLots = products.filter(p => p.category === "Stock Lot").slice(0, 4);
  const recentRfqs = rfqs.slice(0, 5);
  const countries = [...new Set(suppliers.map(s => s.country))].slice(0, 6);

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1920')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/60" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-blue-500/20 text-blue-300 border-blue-500/30 hover:bg-blue-500/20">
              🌍 Trusted Global B2B Sourcing Platform
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Source Premium<br />
              <span className="text-blue-400">Fashion & Apparel</span> Globally
            </h1>
            <p className="mt-4 text-lg text-gray-300 sm:text-xl max-w-2xl">
              Connect with verified garment manufacturers from Bangladesh, China, India, and beyond. 
              Wholesale pricing, trade assurance, and end-to-end logistics.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search 500K+ products..."
                  className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Link href="/catalog">
                <Button size="lg" className="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white">
                  Source Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-1"><CheckCircle className="h-4 w-4 text-green-400" /> Verified Suppliers</span>
              <span className="flex items-center gap-1"><CheckCircle className="h-4 w-4 text-green-400" /> Trade Assurance</span>
              <span className="flex items-center gap-1"><CheckCircle className="h-4 w-4 text-green-400" /> Free Registration</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="mx-auto h-6 w-6 text-primary" />
                <p className="mt-2 text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Why Source with <span className="text-primary">FashionMall</span>?</h2>
            <p className="mt-2 text-muted-foreground">The most trusted B2B platform for fashion and apparel sourcing</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feat) => (
              <Card key={feat.title} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <feat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mt-4 font-semibold">{feat.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{feat.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Featured Products</h2>
              <p className="text-sm text-muted-foreground">Premium wholesale products from verified suppliers</p>
            </div>
            <Link href="/catalog" className="flex items-center text-sm font-medium text-primary hover:underline">
              View All <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <Link key={product.id} href={`/catalog/${product.id}`}>
                <Card className="group border-0 shadow-sm hover:shadow-lg transition-all overflow-hidden">
                  <div className="relative aspect-square overflow-hidden bg-gray-100">
                    <img
                      src={product.images[0]?.url || "/placeholder.svg"}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                    <Badge className="absolute left-2 top-2 bg-primary/90 text-primary-foreground text-xs">
                      ${product.wholesalePrice.toFixed(2)}/pc
                    </Badge>
                    {product.discount && (
                      <Badge className="absolute right-2 top-2 bg-red-500 text-white">-{product.discount}%</Badge>
                    )}
                  </div>
                  <CardContent className="p-3">
                    <p className="text-xs text-muted-foreground truncate">{product.supplierName}</p>
                    <h3 className="mt-1 text-sm font-semibold line-clamp-1">{product.name}</h3>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        MOQ: {product.moq} pcs
                      </span>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{product.countryOfOrigin}</span>
                      </div>
                    </div>
                    <div className="mt-1.5 flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-medium">{product.supplierRating}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Country-wise Suppliers */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold">Source from Top Manufacturing Hubs</h2>
            <p className="mt-2 text-muted-foreground">Connect with suppliers from the world&apos;s leading apparel producing countries</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {countries.map((country) => {
              const countrySuppliers = suppliers.filter(s => s.country === country);
              const countryProducts = products.filter(p => p.countryOfOrigin === country);
              return (
                <Link key={country} href={`/catalog?country=${country}`}>
                  <Card className="group border-0 shadow-sm hover:shadow-md transition-all">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-lg">{country}</h3>
                        <span className="text-3xl">
                          {country === "Bangladesh" ? "🇧🇩" : country === "China" ? "🇨🇳" : country === "India" ? "🇮🇳" : country === "Vietnam" ? "🇻🇳" : country === "Turkey" ? "🇹🇷" : "🇵🇰"}
                        </span>
                      </div>
                      <div className="mt-3 flex gap-4 text-sm text-muted-foreground">
                        <span>{countrySuppliers.length} Suppliers</span>
                        <span>{countryProducts.length} Products</span>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {[...new Set(countrySuppliers.slice(0, 4).map(s => s.mainCategories).flat())].slice(0, 3).map(cat => (
                          <Badge key={cat} variant="secondary" className="text-[10px]">{cat}</Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Suppliers */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Featured Suppliers</h2>
              <p className="text-sm text-muted-foreground">Top-rated verified manufacturers ready to work with you</p>
            </div>
            <Link href="/suppliers" className="flex items-center text-sm font-medium text-primary hover:underline">
              View All <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredSuppliers.map((supplier) => (
              <Link key={supplier.id} href={`/suppliers/${supplier.id}`}>
                <Card className="group border-0 shadow-sm hover:shadow-lg transition-all overflow-hidden">
                  <div className="relative h-24 bg-gradient-to-r from-primary/10 to-primary/5">
                    <img
                      src={supplier.coverImage}
                      alt=""
                      className="h-full w-full object-cover opacity-50"
                    />
                  </div>
                  <CardContent className="relative px-4 pb-4">
                    <div className="flex items-end -mt-10 mb-3">
                      <img
                        src={supplier.logo}
                        alt={supplier.companyName}
                        className="h-16 w-16 rounded-xl border-2 border-white bg-white shadow-sm"
                      />
                      <div className="ml-3 pb-1">
                        <h3 className="font-semibold text-sm">{supplier.companyName}</h3>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {supplier.city}, {supplier.country}
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">{supplier.description}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {supplier.certifications.slice(0, 3).map(cert => (
                        <Badge key={cert} variant="outline" className="text-[10px] bg-green-50 text-green-700 border-green-200">
                          {cert}
                        </Badge>
                      ))}
                      {supplier.certifications.length > 3 && (
                        <Badge variant="outline" className="text-[10px]">+{supplier.certifications.length - 3}</Badge>
                      )}
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{supplier.rating}</span>
                        <span>({supplier.totalOrders}+ orders)</span>
                      </div>
                      <span>{supplier.responseRate}% response</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stock Lots */}
      <section className="bg-gradient-to-r from-orange-50 via-white to-orange-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">🔥 Stock Lots & Clearance</h2>
              <p className="text-sm text-muted-foreground">Grab bulk inventory at unbeatable clearance prices</p>
            </div>
            <Link href="/stock-lots" className="flex items-center text-sm font-medium text-primary hover:underline">
              View All <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stockLots.map((product) => (
              <Link key={product.id} href={`/catalog/${product.id}`}>
                <Card className="group border-2 border-orange-100 shadow-sm hover:shadow-lg transition-all overflow-hidden">
                  <div className="relative aspect-square overflow-hidden bg-gray-100">
                    <img
                      src={product.images[0]?.url || "/placeholder.svg"}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                    <Badge className="absolute left-2 top-2 bg-orange-500 text-white">Clearance</Badge>
                  </div>
                  <CardContent className="p-3">
                    <h3 className="text-sm font-semibold line-clamp-1">{product.name}</h3>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-lg font-bold text-red-600">${(product.wholesalePrice * 0.5).toFixed(2)}</span>
                      <span className="text-sm text-muted-foreground line-through">${product.wholesalePrice.toFixed(2)}</span>
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      MOQ: {product.moq} pcs | {product.countryOfOrigin}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recent RFQs */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Recent RFQs</h2>
              <p className="text-sm text-muted-foreground">Buyers are actively sourcing these products</p>
            </div>
            <Link href="/rfq" className="flex items-center text-sm font-medium text-primary hover:underline">
              View All <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-xl border">
            {recentRfqs.map((rfq, idx) => (
              <Link key={rfq.id} href={`/rfq/${rfq.id}`}>
                <div className={`flex items-center justify-between p-4 ${idx < recentRfqs.length - 1 ? 'border-b' : ''} hover:bg-gray-50 transition-colors`}>
                  <div className="flex items-center gap-4">
                    <div>
                      <h4 className="text-sm font-semibold">{rfq.productName}</h4>
                      <p className="text-xs text-muted-foreground">
                        {rfq.buyerCompany} · {rfq.quantity.toLocaleString()} {rfq.unit} · Target: ${rfq.targetPrice}/{rfq.unit}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className={
                      rfq.status === "won" ? "bg-green-50 text-green-700 border-green-200" :
                      rfq.status === "pending" ? "bg-yellow-50 text-yellow-700 border-yellow-200" :
                      rfq.status === "lost" ? "bg-red-50 text-red-700 border-red-200" :
                      rfq.status === "quoted" ? "bg-blue-50 text-blue-700 border-blue-200" :
                      "bg-gray-50"
                    }>
                      {rfq.status}
                    </Badge>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold">What Our Buyers Say</h2>
            <p className="mt-2 text-gray-400">Trusted by thousands of businesses worldwide</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {testimonials.map((t) => (
              <Card key={t.name} className="border-gray-700 bg-gray-800/50 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-3">
                    {Array(5).fill(0).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-300">&ldquo;{t.text}&rdquo;</p>
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary via-primary to-blue-600">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white">Ready to Transform Your Sourcing?</h2>
          <p className="mt-3 text-lg text-white/80">
            Join 120,000+ businesses already sourcing smarter on FashionMall
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/catalog">
              <Button size="lg" variant="secondary" className="px-8 h-12 text-base">
                Start Sourcing
              </Button>
            </Link>
            <Link href="/rfq/new">
              <Button size="lg" variant="outline" className="px-8 h-12 text-base border-white/30 text-white hover:bg-white/10">
                Post RFQ Free
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
