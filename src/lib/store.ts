"use client";

import { create } from "zustand";
import { UserRole, Product, Supplier, StockLot, RFQ, Inquiry } from "./types";
import { products } from "./data/products";
import { suppliers } from "./data/suppliers";
import { rfqs } from "./data/rfqs";
import { currentUser } from "./data/users";

interface AppState {
  // Role
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  
  // Current user
  currentUser: typeof currentUser;
  
  // Products
  products: Product[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredProducts: () => Product[];
  
  // Saved products
  savedProducts: string[];
  toggleSaveProduct: (productId: string) => void;
  
  // Shortlisted products (for comparison)
  shortlistedProducts: string[];
  toggleShortlistProduct: (productId: string) => void;
  clearShortlist: () => void;
  
  // Saved suppliers
  savedSuppliers: string[];
  toggleSaveSupplier: (supplierId: string) => void;
  
  // Inquiries
  inquiries: Inquiry[];
  addInquiry: (inquiry: Inquiry) => void;
  
  // Demo panel
  demoPanelOpen: boolean;
  setDemoPanelOpen: (open: boolean) => void;
  
  // Filters
  filters: {
    category: string;
    minPrice: number;
    maxPrice: number;
    countries: string[];
    moq: number;
    oem: boolean | null;
    odm: boolean | null;
    exportReady: boolean | null;
    stockAvailable: boolean | null;
  };
  setFilter: (key: string, value: any) => void;
  resetFilters: () => void;
}

const defaultFilters = {
  category: "all",
  minPrice: 0,
  maxPrice: 1000,
  countries: [] as string[],
  moq: 0,
  oem: null as boolean | null,
  odm: null as boolean | null,
  exportReady: null as boolean | null,
  stockAvailable: null as boolean | null,
};

export const useStore = create<AppState>((set, get) => ({
  currentRole: "buyer",
  setCurrentRole: (role) => set({ currentRole: role }),
  
  currentUser: currentUser,
  
  products: products,
  searchQuery: "",
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  filteredProducts: () => {
    const { products, searchQuery, filters } = get();
    let filtered = [...products];
    
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        p => p.name.toLowerCase().includes(q) || 
             p.description.toLowerCase().includes(q) ||
             p.supplierName.toLowerCase().includes(q) ||
             p.category.toLowerCase().includes(q) ||
             p.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    
    if (filters.category !== "all") {
      filtered = filtered.filter(p => p.category === filters.category);
    }
    
    if (filters.minPrice > 0) {
      filtered = filtered.filter(p => p.wholesalePrice >= filters.minPrice);
    }
    if (filters.maxPrice < 1000) {
      filtered = filtered.filter(p => p.wholesalePrice <= filters.maxPrice);
    }
    
    if (filters.countries.length > 0) {
      filtered = filtered.filter(p => filters.countries.includes(p.countryOfOrigin));
    }
    
    if (filters.moq > 0) {
      filtered = filtered.filter(p => p.moq <= filters.moq);
    }
    
    if (filters.oem !== null) {
      filtered = filtered.filter(p => p.oemAvailable === filters.oem);
    }
    if (filters.odm !== null) {
      filtered = filtered.filter(p => p.odmAvailable === filters.odm);
    }
    if (filters.exportReady !== null) {
      filtered = filtered.filter(p => p.exportReady === filters.exportReady);
    }
    if (filters.stockAvailable !== null) {
      filtered = filtered.filter(p => p.stockAvailable === filters.stockAvailable);
    }
    
    return filtered;
  },
  
  savedProducts: [],
  toggleSaveProduct: (productId) => set((state) => ({
    savedProducts: state.savedProducts.includes(productId)
      ? state.savedProducts.filter(id => id !== productId)
      : [...state.savedProducts, productId]
  })),
  
  shortlistedProducts: [],
  toggleShortlistProduct: (productId) => set((state) => ({
    shortlistedProducts: state.shortlistedProducts.includes(productId)
      ? state.shortlistedProducts.filter(id => id !== productId)
      : [...state.shortlistedProducts, productId]
  })),
  clearShortlist: () => set({ shortlistedProducts: [] }),
  
  savedSuppliers: [],
  toggleSaveSupplier: (supplierId) => set((state) => ({
    savedSuppliers: state.savedSuppliers.includes(supplierId)
      ? state.savedSuppliers.filter(id => id !== supplierId)
      : [...state.savedSuppliers, supplierId]
  })),
  
  inquiries: [],
  addInquiry: (inquiry) => set((state) => ({
    inquiries: [...state.inquiries, inquiry]
  })),
  
  demoPanelOpen: false,
  setDemoPanelOpen: (open) => set({ demoPanelOpen: open }),
  
  filters: { ...defaultFilters },
  setFilter: (key, value) => set((state) => ({
    filters: { ...state.filters, [key]: value }
  })),
  resetFilters: () => set({ filters: { ...defaultFilters } }),
}));
