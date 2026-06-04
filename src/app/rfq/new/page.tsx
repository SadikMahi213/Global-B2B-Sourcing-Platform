"use client";

import { MainLayout } from "@/components/layout/MainLayout";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { suppliers } from "@/lib/data/suppliers";
import { toast } from "sonner";
import { ChevronRight, Send } from "lucide-react";
import { useState } from "react";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function NewRFQContent() {
  const searchParams = useSearchParams();
  const productId = searchParams.get("product");

  const [formData, setFormData] = useState({
    productName: "",
    category: "",
    quantity: "",
    unit: "pieces",
    targetPrice: "",
    deliveryCountry: "",
    supplierId: "",
    requirements: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("RFQ submitted successfully! Suppliers will respond shortly.");
  };

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/rfq" className="hover:text-foreground">RFQs</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium">New RFQ</span>
        </div>

        <Card>
          <CardHeader>
            <h1 className="text-2xl font-bold">Request for Quotation</h1>
            <p className="text-sm text-muted-foreground">Fill in your requirements and receive competitive quotes from verified suppliers</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium mb-1.5 block">Product Name *</label>
                  <Input placeholder="e.g. Premium Cotton T-Shirts" value={formData.productName} onChange={e => setFormData({...formData, productName: e.target.value})} required />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Category *</label>
                  <Select onValueChange={(v: any) => setFormData({...formData, category: v || ''})}>
                    <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Men's Fashion">Men&apos;s Fashion</SelectItem>
                      <SelectItem value="Women's Fashion">Women&apos;s Fashion</SelectItem>
                      <SelectItem value="Stock Lot">Stock Lot</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Target Supplier (Optional)</label>
                  <Select onValueChange={(v: any) => setFormData({...formData, supplierId: v || ''})}>
                    <SelectTrigger><SelectValue placeholder="All suppliers" /></SelectTrigger>
                    <SelectContent>
                      {suppliers.map(s => (
                        <SelectItem key={s.id} value={s.id}>{s.companyName}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Quantity *</label>
                  <Input type="number" placeholder="e.g. 10000" value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} required />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Unit</label>
                  <Select defaultValue="pieces" onValueChange={(v: any) => setFormData({...formData, unit: v || 'pieces'})}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pieces">Pieces</SelectItem>
                      <SelectItem value="pairs">Pairs</SelectItem>
                      <SelectItem value="sets">Sets</SelectItem>
                      <SelectItem value="kgs">Kgs</SelectItem>
                      <SelectItem value="meters">Meters</SelectItem>
                      <SelectItem value="lots">Lots</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Target Price (USD) *</label>
                  <Input type="number" step="0.01" placeholder="e.g. 3.50" value={formData.targetPrice} onChange={e => setFormData({...formData, targetPrice: e.target.value})} required />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Delivery Country *</label>
                  <Select onValueChange={(v: any) => setFormData({...formData, deliveryCountry: v || ''})}>
                    <SelectTrigger><SelectValue placeholder="Select country" /></SelectTrigger>
                    <SelectContent>
                      {["USA", "UK", "Germany", "France", "Spain", "Nigeria", "UAE", "Australia", "Canada", "Italy", "Japan", "Singapore"].map(c => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Requirements & Specifications *</label>
                <Textarea className="min-h-[150px]" placeholder="Describe your requirements in detail... Material specifications, sizes, colors, packaging, certifications needed, sample requirements, etc." value={formData.requirements} onChange={e => setFormData({...formData, requirements: e.target.value})} required />
              </div>
              <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-sm text-blue-700">
                <p className="font-medium">💡 Tip</p>
                <p className="text-xs mt-0.5">The more details you provide, the more accurate quotes you&apos;ll receive from suppliers.</p>
              </div>
              <Button type="submit" className="w-full h-12 text-base"><Send className="h-4 w-4 mr-2" /> Submit RFQ</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}

export default function NewRFQPage() {
  return (
    <Suspense fallback={<MainLayout><div className="flex items-center justify-center min-h-[60vh]"><p className="text-muted-foreground">Loading form...</p></div></MainLayout>}>
      <NewRFQContent />
    </Suspense>
  );
}
