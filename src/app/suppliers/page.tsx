"use client";

import { MainLayout } from "@/components/layout/MainLayout";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useStore } from "@/lib/store";
import { suppliers } from "@/lib/data/suppliers";
import { toast } from "sonner";
import { Search, MapPin, Star, Heart, Shield, Award, Factory, Users, ChevronRight, CheckCircle, Globe } from "lucide-react";
import { useState } from "react";

export default function SuppliersPage() {
  const [search, setSearch] = useState("");
  const { savedSuppliers, toggleSaveSupplier } = useStore();

  const filtered = suppliers.filter(s => 
    s.companyName.toLowerCase().includes(search.toLowerCase()) ||
    s.country.toLowerCase().includes(search.toLowerCase()) ||
    s.mainCategories.some(c => c.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium">Supplier Directory</span>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold">Supplier Directory</h1>
            <p className="text-sm text-muted-foreground">{filtered.length} verified manufacturers</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input placeholder="Search suppliers..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold">{suppliers.length}</p><p className="text-xs text-muted-foreground">Total Suppliers</p></CardContent></Card>
          <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold">{suppliers.filter(s => s.verifiedSupplier).length}</p><p className="text-xs text-muted-foreground">Verified</p></CardContent></Card>
          <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold">{suppliers.filter(s => s.tradeAssurance).length}</p><p className="text-xs text-muted-foreground">Trade Assurance</p></CardContent></Card>
          <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold">6</p><p className="text-xs text-muted-foreground">Countries</p></CardContent></Card>
        </div>

        <div className="grid gap-4">
          {filtered.map(supplier => (
            <Link key={supplier.id} href={`/suppliers/${supplier.id}`}>
              <Card className="border-0 shadow-sm hover:shadow-md transition-all">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <img src={supplier.logo} alt={supplier.companyName} className="h-16 w-16 rounded-xl shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold">{supplier.companyName}</h3>
                          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mt-0.5">
                            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{supplier.city}, {supplier.country}</span>
                            <span>·</span>
                            <span className="flex items-center gap-1"><Star className="h-3 w-3 fill-yellow-400 text-yellow-400" /> {supplier.rating}</span>
                            <span>·</span>
                            <span>⏱ {supplier.responseTime}</span>
                          </div>
                        </div>
                        <button onClick={(e) => { e.preventDefault(); toggleSaveSupplier(supplier.id); toast.success(savedSuppliers.includes(supplier.id) ? "Removed" : "Supplier saved"); }}
                          className="shrink-0 h-8 w-8 rounded-lg border flex items-center justify-center hover:bg-gray-50">
                          <Heart className={`h-4 w-4 ${savedSuppliers.includes(supplier.id) ? 'fill-red-500 text-red-500' : ''}`} />
                        </button>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{supplier.description}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <Badge variant="secondary" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                          {supplier.yearsInBusiness} yrs
                        </Badge>
                        <Badge variant="secondary" className="text-xs bg-green-50 text-green-700 border-green-200">
                          {supplier.responseRate}% response
                        </Badge>
                        {supplier.verifiedSupplier && (
                          <Badge variant="outline" className="text-xs bg-amber-50 text-amber-700 border-amber-200">
                            <Award className="h-3 w-3 mr-1" /> Verified
                          </Badge>
                        )}
                        {supplier.tradeAssurance && (
                          <Badge variant="outline" className="text-xs bg-emerald-50 text-emerald-700 border-emerald-200">
                            <Shield className="h-3 w-3 mr-1" /> Trade Assurance
                          </Badge>
                        )}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
                        <span><Factory className="h-3 w-3 inline mr-1" /> {supplier.factorySize}</span>
                        <span><Users className="h-3 w-3 inline mr-1" /> {supplier.employeeCount} employees</span>
                        <span><Globe className="h-3 w-3 inline mr-1" /> {supplier.mainExportMarkets.slice(0, 3).join(", ")}</span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {supplier.certifications.slice(0, 3).map(cert => (
                          <Badge key={cert} variant="outline" className="text-[10px]">{cert}</Badge>
                        ))}
                        {supplier.certifications.length > 3 && (
                          <Badge variant="outline" className="text-[10px]">+{supplier.certifications.length - 3}</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
