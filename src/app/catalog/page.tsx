"use client";

import { MainLayout } from "@/components/layout/MainLayout";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { useStore } from "@/lib/store";
import { products } from "@/lib/data/products";
import { suppliers } from "@/lib/data/suppliers";
import { toast } from "sonner";
import { Search, SlidersHorizontal, MapPin, Star, Heart, ChevronRight, Grid3X3, List, Filter, X } from "lucide-react";
import { useState } from "react";

const categories = ["All", "Men's Fashion", "Women's Fashion", "Stock Lot"];
const countries = [...new Set(products.map(p => p.countryOfOrigin))];

export default function CatalogPage() {
  const { searchQuery, setSearchQuery, savedProducts, toggleSaveProduct, shortlistedProducts, toggleShortlistProduct } = useStore();
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [stockOnly, setStockOnly] = useState(false);
  const [exportOnly, setExportOnly] = useState(false);

  let filtered = [...products];

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.supplierName.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }

  if (category !== "All") {
    filtered = filtered.filter(p => p.category === category);
  }

  filtered = filtered.filter(p => p.wholesalePrice >= priceRange[0] && p.wholesalePrice <= priceRange[1]);

  if (selectedCountries.length > 0) {
    filtered = filtered.filter(p => selectedCountries.includes(p.countryOfOrigin));
  }

  if (stockOnly) filtered = filtered.filter(p => p.stockAvailable);
  if (exportOnly) filtered = filtered.filter(p => p.exportReady);

  switch (sortBy) {
    case "price-low": filtered.sort((a, b) => a.wholesalePrice - b.wholesalePrice); break;
    case "price-high": filtered.sort((a, b) => b.wholesalePrice - a.wholesalePrice); break;
    case "moq": filtered.sort((a, b) => a.moq - b.moq); break;
    case "rating": filtered.sort((a, b) => b.supplierRating - a.supplierRating); break;
    default: filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break;
  }

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium">Product Catalog</span>
        </div>

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Product Catalog</h1>
            <p className="text-sm text-muted-foreground">{filtered.length} products found</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
              <Filter className="h-4 w-4 mr-1" /> Filters
            </Button>
            <div className="hidden sm:flex border rounded-md">
              <Button variant={viewMode === "grid" ? "default" : "ghost"} size="icon" className="h-8 w-8 rounded-none rounded-l-md" onClick={() => setViewMode("grid")}>
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button variant={viewMode === "list" ? "default" : "ghost"} size="icon" className="h-8 w-8 rounded-none rounded-r-md" onClick={() => setViewMode("list")}>
                <List className="h-4 w-4" />
              </Button>
            </div>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
              className="h-8 rounded-md border border-input bg-background px-2 text-xs">
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="moq">MOQ: Low to High</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar Filters */}
          <div className={`w-64 shrink-0 space-y-5 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div>
              <h3 className="text-sm font-semibold mb-3">Category</h3>
              <div className="space-y-1.5">
                {categories.map(cat => (
                  <button key={cat} onClick={() => setCategory(cat)}
                    className={`w-full text-left px-3 py-1.5 text-sm rounded-md transition-colors ${category === cat ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-gray-100'}`}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <Separator />
            <div>
              <h3 className="text-sm font-semibold mb-3">Price Range (USD)</h3>
              <Slider value={priceRange} onValueChange={(v) => setPriceRange(Array.isArray(v) ? [...v] : [v])} max={100} step={1} className="my-4" />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>
            <Separator />
            <div>
              <h3 className="text-sm font-semibold mb-3">Country of Origin</h3>
              <div className="space-y-2">
                {countries.map(country => (
                  <label key={country} className="flex items-center gap-2 text-sm cursor-pointer">
                    <Checkbox checked={selectedCountries.includes(country)}
                      onCheckedChange={(checked) => {
                        if (checked) setSelectedCountries([...selectedCountries, country]);
                        else setSelectedCountries(selectedCountries.filter(c => c !== country));
                      }} />
                    {country}
                  </label>
                ))}
              </div>
            </div>
            <Separator />
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <Checkbox checked={stockOnly} onCheckedChange={(c) => setStockOnly(c === true)} />
                In Stock Only
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <Checkbox checked={exportOnly} onCheckedChange={(c) => setExportOnly(c === true)} />
                Export Ready
              </label>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <Search className="mx-auto h-10 w-10 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold">No products found</h3>
                <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
                <Button variant="outline" className="mt-4" onClick={() => { setSearchQuery(""); setCategory("All"); setPriceRange([0, 100]); setSelectedCountries([]); }}>
                  Reset Filters
                </Button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map(product => (
                  <Link key={product.id} href={`/catalog/${product.id}`}>
                    <Card className="group border-0 shadow-sm hover:shadow-lg transition-all overflow-hidden h-full">
                      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                        <img src={product.images[0]?.url || "/placeholder.svg"} alt={product.name} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                        <div className="absolute top-2 left-2 flex gap-1">
                          <Badge className="bg-primary/90 text-primary-foreground text-xs">
                            ${product.wholesalePrice.toFixed(2)}/pc
                          </Badge>
                          {product.category === "Stock Lot" && <Badge className="bg-orange-500 text-white text-xs">Clearance</Badge>}
                        </div>
                        <button onClick={(e) => { e.preventDefault(); toggleSaveProduct(product.id); toast.success(savedProducts.includes(product.id) ? "Removed from saved" : "Product saved"); }}
                          className="absolute top-2 right-2 h-7 w-7 rounded-full bg-white/80 flex items-center justify-center hover:bg-white transition-colors">
                          <Heart className={`h-3.5 w-3.5 ${savedProducts.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                        </button>
                      </div>
                      <CardContent className="p-3">
                        <p className="text-xs text-muted-foreground truncate">{product.supplierName}</p>
                        <h3 className="text-sm font-semibold line-clamp-1 mt-0.5">{product.name}</h3>
                        <div className="mt-2 flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">MOQ: {product.moq} pcs</span>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-muted-foreground" />
                            <span className="text-muted-foreground">{product.countryOfOrigin}</span>
                          </div>
                        </div>
                        <div className="mt-1.5 flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-xs">{product.supplierRating}</span>
                          </div>
                          <span className="text-xs text-green-600 font-medium">{product.exportReady ? "Export Ready" : ""}</span>
                        </div>
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {product.tags.slice(0, 2).map(tag => (
                            <Badge key={tag} variant="secondary" className="text-[9px] py-0">{tag}</Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map(product => (
                  <Link key={product.id} href={`/catalog/${product.id}`}>
                    <Card className="group border-0 shadow-sm hover:shadow-md transition-all">
                      <div className="flex gap-4 p-3">
                        <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                          <img src={product.images[0]?.url || "/placeholder.svg"} alt={product.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-muted-foreground">{product.supplierName}</p>
                          <h3 className="text-sm font-semibold truncate">{product.name}</h3>
                          <div className="mt-1 flex flex-wrap gap-2 text-xs text-muted-foreground">
                            <span>MOQ: {product.moq} pcs</span>
                            <span>{product.countryOfOrigin}</span>
                            <span>{product.material}</span>
                          </div>
                          <div className="mt-2 flex items-center justify-between">
                            <span className="text-lg font-bold text-primary">${product.wholesalePrice.toFixed(2)}/pc</span>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <span className="text-xs">{product.supplierRating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            )}

            {/* Pagination */}
            {filtered.length > 0 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <Button variant="outline" size="sm" disabled>Previous</Button>
                <Button variant="default" size="sm" className="h-8 w-8 p-0">1</Button>
                <Button variant="outline" size="sm" className="h-8 w-8 p-0">2</Button>
                <Button variant="outline" size="sm" className="h-8 w-8 p-0">3</Button>
                <span className="text-xs text-muted-foreground">...</span>
                <Button variant="outline" size="sm">Next</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
