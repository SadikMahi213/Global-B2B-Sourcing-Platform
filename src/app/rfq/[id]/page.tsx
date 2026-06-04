"use client";

import { useParams } from "next/navigation";
import { MainLayout } from "@/components/layout/MainLayout";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { rfqs } from "@/lib/data/rfqs";
import { toast } from "sonner";
import { ChevronRight, FileText, Clock, MapPin, DollarSign, Package, Send, CheckCircle, XCircle, MessageSquare, ArrowLeft } from "lucide-react";
import { useState } from "react";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-50 text-yellow-700 border-yellow-200",
  quoted: "bg-blue-50 text-blue-700 border-blue-200",
  negotiating: "bg-purple-50 text-purple-700 border-purple-200",
  won: "bg-green-50 text-green-700 border-green-200",
  lost: "bg-red-50 text-red-700 border-red-200",
  cancelled: "bg-gray-50 text-gray-500 border-gray-200",
};

export default function RFQDetailPage() {
  const params = useParams();
  const rfq = rfqs.find(r => r.id === params.id);
  const [replyMessage, setReplyMessage] = useState("");

  if (!rfq) {
    return <MainLayout><div className="text-center py-20"><h2 className="text-2xl font-bold">RFQ not found</h2></div></MainLayout>;
  }

  return (
    <MainLayout>
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/rfq" className="hover:text-foreground">RFQs</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium">RFQ Detail</span>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {/* RFQ Details */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h1 className="text-xl font-bold">{rfq.productName}</h1>
                    <p className="text-sm text-muted-foreground mt-1">by {rfq.buyerCompany} · {rfq.buyerCountry}</p>
                  </div>
                  <Badge variant="outline" className={statusColors[rfq.status]}>{rfq.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-lg bg-gray-50 p-3 text-center">
                    <Package className="h-4 w-4 mx-auto text-primary mb-1" />
                    <p className="text-lg font-bold">{rfq.quantity.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">{rfq.unit}</p>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-3 text-center">
                    <DollarSign className="h-4 w-4 mx-auto text-primary mb-1" />
                    <p className="text-lg font-bold">${rfq.targetPrice}</p>
                    <p className="text-xs text-muted-foreground">Target per {rfq.unit}</p>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-3 text-center">
                    <MapPin className="h-4 w-4 mx-auto text-primary mb-1" />
                    <p className="text-lg font-bold truncate">{rfq.deliveryCountry}</p>
                    <p className="text-xs text-muted-foreground">Delivery</p>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-3 text-center">
                    <Clock className="h-4 w-4 mx-auto text-primary mb-1" />
                    <p className="text-lg font-bold text-xs truncate">{new Date(rfq.createdAt).toLocaleDateString()}</p>
                    <p className="text-xs text-muted-foreground">Posted</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-2">Requirements</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{rfq.requirements}</p>
                </div>
              </CardContent>
            </Card>

            {/* Supplier Responses */}
            <Card>
              <CardHeader>
                <h2 className="text-lg font-bold">Supplier Responses ({rfq.responses.length})</h2>
              </CardHeader>
              <CardContent className="space-y-4">
                {rfq.responses.length === 0 ? (
                  <div className="text-center py-8 text-sm text-muted-foreground">
                    <Clock className="h-8 w-8 mx-auto mb-2" />
                    <p>No responses yet. Suppliers are reviewing your RFQ.</p>
                  </div>
                ) : (
                  rfq.responses.map((response) => (
                    <div key={response.id} className="rounded-lg border p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-semibold text-sm">{response.supplierName}</h4>
                          <p className="text-xs text-muted-foreground">
                            Quoted: <span className="text-lg font-bold text-primary">${response.quotedPrice}</span> / {rfq.unit}
                          </p>
                        </div>
                        <Badge variant="outline" className={
                          response.status === "accepted" ? "bg-green-50 text-green-700 border-green-200" :
                          response.status === "rejected" ? "bg-red-50 text-red-700 border-red-200" :
                          response.status === "countered" ? "bg-purple-50 text-purple-700 border-purple-200" :
                          "bg-blue-50 text-blue-700 border-blue-200"
                        }>{response.status}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">{response.message}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span>⏱ {response.deliveryTime}</span>
                        <span>💳 {response.paymentTerms[0]}</span>
                      </div>
                      <div className="mt-3 flex gap-2">
                        {rfq.status !== "won" && rfq.status !== "lost" && rfq.status !== "cancelled" && (
                          <>
                            <Button size="sm" onClick={() => toast.success("Quote accepted!")}>
                              <CheckCircle className="h-3.5 w-3.5 mr-1" /> Accept
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => toast.success("Counter offer sent")}>
                              Counter Offer
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600" onClick={() => toast.error("Quote declined")}>
                              Decline
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            {/* Reply Section */}
            {rfq.status !== "won" && rfq.status !== "lost" && rfq.status !== "cancelled" && (
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-sm mb-2">Send Message</h3>
                  <Textarea className="min-h-[100px]" placeholder="Type your message here..." value={replyMessage} onChange={e => setReplyMessage(e.target.value)} />
                  <div className="mt-2 flex gap-2">
                    <Button size="sm" onClick={() => { toast.success("Message sent!"); setReplyMessage(""); }}>
                      <Send className="h-3.5 w-3.5 mr-1" /> Send
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => toast.success("Sample requested!")}>
                      Request Sample
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <Card>
              <CardContent className="p-4 space-y-3">
                <h3 className="font-semibold text-sm">Quick Actions</h3>
                <Button className="w-full" size="sm" onClick={() => toast.success("Quote submitted!")}>Submit Quote</Button>
                <Button className="w-full" size="sm" variant="outline" onClick={() => toast.success("Supplier messaged!")}>
                  <MessageSquare className="h-3.5 w-3.5 mr-1" /> Contact Buyer
                </Button>
                <Button variant="outline" className="w-full" size="sm" onClick={() => toast.success("Report sent!")}>
                  Report Issue
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold text-sm mb-2">RFQ Timeline</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="h-2 w-2 rounded-full bg-green-500 shrink-0" />
                    <span>Created <span className="text-muted-foreground">{new Date(rfq.createdAt).toLocaleDateString()}</span></span>
                  </div>
                  {rfq.responses.map(r => (
                    <div key={r.id} className="flex items-center gap-2 text-xs">
                      <div className="h-2 w-2 rounded-full bg-blue-500 shrink-0" />
                      <span>Quote by {r.supplierName}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-2 text-xs">
                    <div className="h-2 w-2 rounded-full bg-gray-300 shrink-0" />
                    <span className="text-muted-foreground">Last updated {new Date(rfq.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
