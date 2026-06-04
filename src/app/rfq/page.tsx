"use client";

import { MainLayout } from "@/components/layout/MainLayout";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { rfqs } from "@/lib/data/rfqs";
import { ChevronRight, Plus, Search, FileText, Filter } from "lucide-react";
import { useState } from "react";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-50 text-yellow-700 border-yellow-200",
  quoted: "bg-blue-50 text-blue-700 border-blue-200",
  negotiating: "bg-purple-50 text-purple-700 border-purple-200",
  won: "bg-green-50 text-green-700 border-green-200",
  lost: "bg-red-50 text-red-700 border-red-200",
  cancelled: "bg-gray-50 text-gray-500 border-gray-200",
};

export default function RFQPage() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = rfqs.filter(r => {
    if (statusFilter !== "all" && r.status !== statusFilter) return false;
    if (search && !r.productName.toLowerCase().includes(search.toLowerCase()) && !r.buyerCompany.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium">RFQ Marketplace</span>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold">RFQ Marketplace</h1>
            <p className="text-sm text-muted-foreground">{rfqs.length} requests for quotation</p>
          </div>
          <Link href="/rfq/new"><Button><Plus className="h-4 w-4 mr-1" /> Post New RFQ</Button></Link>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input className="w-full h-10 rounded-lg border pl-9 pr-3 text-sm" placeholder="Search RFQs..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-1.5">
            {["all", "pending", "quoted", "negotiating", "won", "lost"].map(s => (
              <button key={s} onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${statusFilter === s ? 'bg-primary text-primary-foreground' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border overflow-hidden">
          {filtered.map((rfq, idx) => (
            <Link key={rfq.id} href={`/rfq/${rfq.id}`}>
              <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 ${idx < filtered.length - 1 ? 'border-b' : ''} hover:bg-gray-50 transition-colors`}>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 shrink-0">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">{rfq.productName}</h3>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mt-0.5">
                      <span>{rfq.buyerCompany}</span>
                      <span>·</span>
                      <span>{rfq.quantity.toLocaleString()} {rfq.unit}</span>
                      <span>·</span>
                      <span>Target: ${rfq.targetPrice}/{rfq.unit}</span>
                      <span>·</span>
                      <span>{rfq.buyerCountry} → {rfq.deliveryCountry}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <Badge variant="outline" className={statusColors[rfq.status]}>{rfq.status}</Badge>
                  <span className="text-xs text-muted-foreground">{new Date(rfq.createdAt).toLocaleDateString()}</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
