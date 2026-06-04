"use client";

import { MainLayout } from "@/components/layout/MainLayout";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useStore } from "@/lib/store";
import { products } from "@/lib/data/products";
import { toast } from "sonner";
import { CheckCircle, XCircle, ArrowLeft, Trash2, Star, MapPin, Package } from "lucide-react";

export default function ComparisonPage() {
  const { shortlistedProducts, toggleShortlistProduct, clearShortlist } = useStore();
  const compareItems = products.filter(p => shortlistedProducts.includes(p.id));

  const sections = [
    { label: "Price", key: "price", render: (p: typeof products[0]) => <span className="text-lg font-bold text-primary">${p.wholesalePrice.toFixed(2)}/pc</span> },
    { label: "MOQ", key: "moq", render: (p: typeof products[0]) => <span>{p.moq} pieces</span> },
    { label: "Material", key: "material", render: (p: typeof products[0]) => <span>{p.material}</span> },
    { label: "GSM", key: "gsm", render: (p: typeof products[0]) => <span>{p.gsm}</span> },
    { label: "Size Range", key: "size", render: (p: typeof products[0]) => <span>{p.sizeRange}</span> },
    { label: "Country", key: "country", render: (p: typeof products[0]) => <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{p.countryOfOrigin}</span> },
    { label: "Lead Time", key: "lead", render: (p: typeof products[0]) => <span>{p.leadTime}</span> },
    { label: "Capacity", key: "capacity", render: (p: typeof products[0]) => <span className="text-xs">{p.productionCapacityPerMonth}</span> },
    { label: "Export Ready", key: "export", render: (p: typeof products[0]) => <span>{p.exportReady ? <CheckCircle className="h-5 w-5 text-green-500 mx-auto" /> : <XCircle className="h-5 w-5 text-red-500 mx-auto" />}</span> },
    { label: "OEM Available", key: "oem", render: (p: typeof products[0]) => <span>{p.oemAvailable ? <CheckCircle className="h-5 w-5 text-green-500 mx-auto" /> : <XCircle className="h-5 w-5 text-red-500 mx-auto" />}</span> },
    { label: "ODM Available", key: "odm", render: (p: typeof products[0]) => <span>{p.odmAvailable ? <CheckCircle className="h-5 w-5 text-green-500 mx-auto" /> : <XCircle className="h-5 w-5 text-red-500 mx-auto" />}</span> },
    { label: "Sample Available", key: "sample", render: (p: typeof products[0]) => <span>{p.sampleAvailable ? <CheckCircle className="h-5 w-5 text-green-500 mx-auto" /> : <XCircle className="h-5 w-5 text-red-500 mx-auto" />}</span> },
    { label: "Sustainability", key: "sustainable", render: (p: typeof products[0]) => <span>{p.sustainabilityCompliance ? <CheckCircle className="h-5 w-5 text-green-500 mx-auto" /> : <XCircle className="h-5 w-5 text-red-500 mx-auto" />}</span> },
    { label: "Rating", key: "rating", render: (p: typeof products[0]) => <div className="flex items-center justify-center gap-1"><Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />{p.supplierRating}</div> },
    { label: "Shipping", key: "shipping", render: (p: typeof products[0]) => <div className="flex flex-wrap gap-1 justify-center">{p.availableShippingMethods.slice(0, 2).map(s => <Badge key={s} variant="secondary" className="text-[9px]">{s}</Badge>)}</div> },
  ];

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Product Comparison</h1>
            <p className="text-sm text-muted-foreground">{compareItems.length} products selected</p>
          </div>
          <div className="flex gap-2">
            {compareItems.length > 0 && (
              <Button variant="outline" size="sm" onClick={() => { clearShortlist(); toast.success("Comparison cleared"); }}>
                <Trash2 className="h-4 w-4 mr-1" /> Clear All
              </Button>
            )}
            <Link href="/catalog"><Button variant="outline" size="sm"><ArrowLeft className="h-4 w-4 mr-1" /> Back to Catalog</Button></Link>
          </div>
        </div>

        {compareItems.length === 0 ? (
          <div className="text-center py-20">
            <Star className="mx-auto h-10 w-10 text-muted-foreground" />
            <h3 className="mt-3 text-lg font-semibold">No products to compare</h3>
            <p className="text-sm text-muted-foreground">Shortlist products from the catalog to compare them side by side</p>
            <Link href="/catalog"><Button className="mt-4">Browse Products</Button></Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <div className="min-w-[640px]">
              {/* Product Headers */}
              <div className="grid grid-cols-[120px_repeat(auto-fit,minmax(200px,1fr))] gap-px bg-gray-200 rounded-t-xl overflow-hidden">
                <div className="bg-gray-50 p-3" />
                {compareItems.map(product => (
                  <div key={product.id} className="bg-white p-3 text-center">
                    <div className="relative mb-2">
                      <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 mb-2">
                        <img src={product.images[0]?.url} alt={product.name} className="h-full w-full object-cover" />
                      </div>
                      <button onClick={() => { toggleShortlistProduct(product.id); toast.success("Removed from comparison"); }}
                        className="absolute top-1 right-1 h-6 w-6 rounded-full bg-white/80 flex items-center justify-center hover:bg-white">
                        <Trash2 className="h-3 w-3 text-red-500" />
                      </button>
                    </div>
                    <Link href={`/catalog/${product.id}`} className="text-sm font-semibold hover:text-primary line-clamp-2">{product.name}</Link>
                    <p className="text-xs text-muted-foreground mt-0.5">{product.supplierName}</p>
                    <Link href={`/rfq/new?product=${product.id}`}>
                      <Button size="sm" variant="outline" className="w-full mt-2 h-7 text-xs">
                        <Package className="h-3 w-3 mr-1" /> RFQ
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>

              {/* Spec Rows */}
              {sections.map(section => (
                <div key={section.key} className="grid grid-cols-[120px_repeat(auto-fit,minmax(200px,1fr))] gap-px bg-gray-200">
                  <div className="bg-gray-50 p-3 text-xs font-medium text-muted-foreground flex items-center">
                    {section.label}
                  </div>
                  {compareItems.map((product, idx) => (
                    <div key={`${product.id}-${section.key}`} className={`bg-white p-3 text-sm text-center flex items-center justify-center ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                      {section.render(product)}
                    </div>
                  ))}
                </div>
              ))}

              {/* Actions Bottom */}
              <div className="grid grid-cols-[120px_repeat(auto-fit,minmax(200px,1fr))] gap-px bg-gray-200 rounded-b-xl overflow-hidden">
                <div className="bg-gray-50 p-3" />
                {compareItems.map(product => (
                  <div key={product.id} className="bg-white p-3 text-center">
                    <Link href={`/rfq/new?product=${product.id}`}>
                      <Button size="sm" className="w-full">
                        Request Quote
                      </Button>
                    </Link>
                    <Link href={`/catalog/${product.id}`}>
                      <Button size="sm" variant="ghost" className="w-full mt-1">
                        View Details
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
