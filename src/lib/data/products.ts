import { Product } from "../types";

const supplierRefs = [
  { id: "sup-001", name: "Dhaka Garments Export Ltd", logo: "https://api.dicebear.com/9.x/initials/svg?seed=DG&backgroundColor=4f46e5&textColor=ffffff", country: "Bangladesh", rating: 4.8 },
  { id: "sup-002", name: "Shanghai Textile Group", logo: "https://api.dicebear.com/9.x/initials/svg?seed=ST&backgroundColor=dc2626&textColor=ffffff", country: "China", rating: 4.7 },
  { id: "sup-003", name: "Mumbai Fashion House", logo: "https://api.dicebear.com/9.x/initials/svg?seed=MF&backgroundColor=0891b2&textColor=ffffff", country: "India", rating: 4.6 },
  { id: "sup-004", name: "Hanoi Textile & Garment", logo: "https://api.dicebear.com/9.x/initials/svg?seed=HT&backgroundColor=65a30d&textColor=ffffff", country: "Vietnam", rating: 4.5 },
  { id: "sup-005", name: "Istanbul Moda Tekstil", logo: "https://api.dicebear.com/9.x/initials/svg?seed=IM&backgroundColor=d97706&textColor=ffffff", country: "Turkey", rating: 4.7 },
  { id: "sup-006", name: "Lahore Textile Mills", logo: "https://api.dicebear.com/9.x/initials/svg?seed=LT&backgroundColor=7c3aed&textColor=ffffff", country: "Pakistan", rating: 4.4 },
  { id: "sup-007", name: "Chittagong Knitwear Ltd", logo: "https://api.dicebear.com/9.x/initials/svg?seed=CK&backgroundColor=0d9488&textColor=ffffff", country: "Bangladesh", rating: 4.3 },
  { id: "sup-008", name: "Shenzhen Apparel Co", logo: "https://api.dicebear.com/9.x/initials/svg?seed=SA&backgroundColor=db2777&textColor=ffffff", country: "China", rating: 4.6 },
  { id: "sup-009", name: "Delhi Couture Creations", logo: "https://api.dicebear.com/9.x/initials/svg?seed=DC&backgroundColor=c026d3&textColor=ffffff", country: "India", rating: 4.8 },
  { id: "sup-010", name: "Ho Chi Minh Garments", logo: "https://api.dicebear.com/9.x/initials/svg?seed=HG&backgroundColor=ca8a04&textColor=ffffff", country: "Vietnam", rating: 4.2 },
  { id: "sup-011", name: "Bursa Cotton Textiles", logo: "https://api.dicebear.com/9.x/initials/svg?seed=BC&backgroundColor=15803d&textColor=ffffff", country: "Turkey", rating: 4.6 },
  { id: "sup-012", name: "Karachi Denim Works", logo: "https://api.dicebear.com/9.x/initials/svg?seed=KD&backgroundColor=1e40af&textColor=ffffff", country: "Pakistan", rating: 4.5 },
  { id: "sup-013", name: "Jaipur Handloom Exports", logo: "https://api.dicebear.com/9.x/initials/svg?seed=JH&backgroundColor=e11d48&textColor=ffffff", country: "India", rating: 4.4 },
  { id: "sup-014", name: "Ningbo Fashion Manufacturing", logo: "https://api.dicebear.com/9.x/initials/svg?seed=NF&backgroundColor=4f46e5&textColor=ffffff", country: "China", rating: 4.5 },
  { id: "sup-015", name: "Bangladesh Eco Garments", logo: "https://api.dicebear.com/9.x/initials/svg?seed=BE&backgroundColor=16a34a&textColor=ffffff", country: "Bangladesh", rating: 4.7 },
  { id: "sup-025", name: "Denizli Home Textiles", logo: "https://api.dicebear.com/9.x/initials/svg?seed=DH&backgroundColor=15803d&textColor=ffffff", country: "Turkey", rating: 4.6 },
  { id: "sup-026", name: "Sialkot Sports Garments", logo: "https://api.dicebear.com/9.x/initials/svg?seed=SS&backgroundColor=1e40af&textColor=ffffff", country: "Pakistan", rating: 4.4 },
  { id: "sup-027", name: "Xiamen Lace & Fashion", logo: "https://api.dicebear.com/9.x/initials/svg?seed=XL&backgroundColor=4f46e5&textColor=ffffff", country: "China", rating: 4.5 },
  { id: "sup-023", name: "Bangalore Tech Wear", logo: "https://api.dicebear.com/9.x/initials/svg?seed=BT&backgroundColor=c026d3&textColor=ffffff", country: "India", rating: 4.5 },
  { id: "sup-028", name: "Bangladesh Uniform Manufacturing", logo: "https://api.dicebear.com/9.x/initials/svg?seed=BU&backgroundColor=16a34a&textColor=ffffff", country: "Bangladesh", rating: 4.3 },
  { id: "sup-029", name: "Gujarat Cotton Mills", logo: "https://api.dicebear.com/9.x/initials/svg?seed=GC&backgroundColor=e11d48&textColor=ffffff", country: "India", rating: 4.4 },
  { id: "sup-030", name: "Phnom Penh Garments Ltd", logo: "https://api.dicebear.com/9.x/initials/svg?seed=PP&backgroundColor=0891b2&textColor=ffffff", country: "Vietnam", rating: 3.8 },
  { id: "sup-018", name: "Da Nang Textile Co", logo: "https://api.dicebear.com/9.x/initials/svg?seed=DT&backgroundColor=65a30d&textColor=ffffff", country: "Vietnam", rating: 4.1 },
];

const categories = ["Men's Fashion", "Women's Fashion", "Stock Lot"];

const mensSubcategories = ["Casual Shirts", "Formal Shirts", "T-Shirts & Polos", "Suits & Blazers", "Jeans & Denim", "Trousers & Chinos", "Activewear", "Jackets & Outerwear", "Knitwear", "Ethnic Wear"];
const womensSubcategories = ["Dresses", "Tops & Blouses", "T-Shirts & Tanks", "Skirts & Shorts", "Pants & Leggings", "Jeans", "Activewear", "Jackets & Coats", "Knitwear", "Ethnic & Traditional"];
const stockLotCategories = ["Clearance Stock", "Overruns", "Surplus Inventory", "Seasonal Closeout", "Export Rejects", "Liquidations"];

const materials = [
  "100% Cotton", "Organic Cotton", "Cotton-Polyester Blend", "Polyester", "Linen", "Silk", "Viscose", "Modal",
  "Tencel", "Denim", "Wool", "Cashmere", "Cotton-Spandex", "Nylon", "Rayon", "Hemp Cotton Blend",
  "Bamboo Cotton", "Recycled Polyester", "Cotton-Linen Blend", "Polyester-Spandex"
];

const packagingOptions = [
  "Polybag with header card", "Export standard carton", "Individual polybag", "Bulk pack in bales",
  "Master carton with inner polybags", "Hanging garments on hangers", "Flat pack in export carton",
  "Vacuum pack", "Gift box packaging", "Eco-friendly kraft packaging"
];

const shippingMethods = ["Sea Freight (FOB)", "Sea Freight (CIF)", "Air Freight", "Rail Freight", "Express Courier", "Door-to-Door (DDP)", "Sea + Truck Combined", "Air + Express"];

const paymentTerms = [
  "T/T (30% deposit, 70% before shipment)", "T/T (50% deposit, 50% balance)", "L/C at Sight",
  "L/C 30 Days", "L/C 60 Days", "D/P (Documents Against Payment)", "D/A (Documents Against Acceptance)",
  "PayPal", "Western Union", "MoneyGram", "Alibaba Trade Assurance"
];

const hsCodes = ["6204.62", "6109.10", "6205.20", "6203.42", "6204.44", "6206.30", "6110.20", "6208.21", "6212.10", "6203.32", "6204.63", "6105.20", "6114.20", "6207.11", "6211.32"];

const imageUrls: Record<string, string[]> = {
  "Men's Fashion": [
    "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&h=600&fit=crop",
  ],
  "Women's Fashion": [
    "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&h=600&fit=crop",
  ],
  "Stock Lot": [
    "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=600&fit=crop",
  ]
};

const colorVariants: { name: string; hex: string }[][] = [
  [{ name: "Black", hex: "#000000" }, { name: "White", hex: "#FFFFFF" }, { name: "Navy", hex: "#000080" }, { name: "Grey", hex: "#808080" }],
  [{ name: "Red", hex: "#FF0000" }, { name: "Blue", hex: "#0000FF" }, { name: "Green", hex: "#008000" }, { name: "Yellow", hex: "#FFFF00" }],
  [{ name: "Pink", hex: "#FFC0CB" }, { name: "Purple", hex: "#800080" }, { name: "Orange", hex: "#FFA500" }, { name: "Brown", hex: "#A52A2A" }],
  [{ name: "Maroon", hex: "#800000" }, { name: "Teal", hex: "#008080" }, { name: "Coral", hex: "#FF7F50" }, { name: "Olive", hex: "#808000" }],
  [{ name: "Beige", hex: "#F5F5DC" }, { name: "Burgundy", hex: "#800020" }, { name: "Charcoal", hex: "#36454F" }, { name: "Cream", hex: "#FFFDD0" }],
  [{ name: "Sky Blue", hex: "#87CEEB" }, { name: "Lavender", hex: "#E6E6FA" }, { name: "Mustard", hex: "#FFDB58" }, { name: "Rust", hex: "#B7410E" }],
  [{ name: "Black", hex: "#000000" }, { name: "White", hex: "#FFFFFF" }, { name: "Red", hex: "#FF0000" }, { name: "Blue", hex: "#0000FF" }],
  [{ name: "Navy", hex: "#000080" }, { name: "Grey", hex: "#808080" }, { name: "Black", hex: "#000000" }, { name: "White", hex: "#FFFFFF" }],
];

const mensProducts = [
  { name: "Premium Cotton Casual Shirt", material: "100% Cotton", gsm: "130-150", sizeRange: "S-5XL", moq: 200, priceLow: 4.50, priceHigh: 8.50, capacity: "50,000 pieces/month", leadTime: "25-35 days" },
  { name: "Classic Fit Formal Dress Shirt", material: "Cotton-Polyester Blend", gsm: "120-140", sizeRange: "38-52", moq: 300, priceLow: 5.00, priceHigh: 9.00, capacity: "60,000 pieces/month", leadTime: "30-40 days" },
  { name: "Heavyweight Cotton T-Shirt", material: "100% Cotton", gsm: "180-200", sizeRange: "S-6XL", moq: 500, priceLow: 2.50, priceHigh: 5.00, capacity: "100,000 pieces/month", leadTime: "20-30 days" },
  { name: "Slim Fit Stretch Chinos", material: "Cotton-Spandex", gsm: "240-260", sizeRange: "28-44", moq: 300, priceLow: 7.00, priceHigh: 12.00, capacity: "40,000 pieces/month", leadTime: "25-35 days" },
  { name: "Classic 5-Pocket Denim Jeans", material: "Denim", gsm: "340-420", sizeRange: "28-46", moq: 500, priceLow: 8.00, priceHigh: 15.00, capacity: "80,000 pieces/month", leadTime: "30-45 days" },
  { name: "Premium Wool Blend Suit", material: "Wool", gsm: "260-300", sizeRange: "38-56", moq: 100, priceLow: 35.00, priceHigh: 65.00, capacity: "10,000 pieces/month", leadTime: "45-60 days" },
  { name: "Performance Polo Shirt", material: "Cotton-Polyester Blend", gsm: "180-200", sizeRange: "S-5XL", moq: 500, priceLow: 3.50, priceHigh: 7.00, capacity: "80,000 pieces/month", leadTime: "20-30 days" },
  { name: "Linen Blend Summer Shirt", material: "Linen", gsm: "140-160", sizeRange: "S-4XL", moq: 200, priceLow: 5.50, priceHigh: 10.00, capacity: "30,000 pieces/month", leadTime: "25-35 days" },
  { name: "Athletic Fit Joggers", material: "Polyester", gsm: "240-280", sizeRange: "S-4XL", moq: 300, priceLow: 6.00, priceHigh: 10.00, capacity: "50,000 pieces/month", leadTime: "20-30 days" },
  { name: "Woven Formal Trouser", material: "Polyester", gsm: "200-240", sizeRange: "30-48", moq: 300, priceLow: 7.00, priceHigh: 13.00, capacity: "40,000 pieces/month", leadTime: "25-35 days" },
  { name: "Bomber Jacket - Nylon Shell", material: "Nylon", gsm: "180-220", sizeRange: "S-4XL", moq: 200, priceLow: 12.00, priceHigh: 22.00, capacity: "20,000 pieces/month", leadTime: "35-45 days" },
  { name: "Organic Cotton Hoodie", material: "Organic Cotton", gsm: "300-350", sizeRange: "S-5XL", moq: 300, priceLow: 8.00, priceHigh: 15.00, capacity: "30,000 pieces/month", leadTime: "25-35 days" },
  { name: "V-Neck Cashmere Sweater", material: "Cashmere", gsm: "200-240", sizeRange: "S-3XL", moq: 100, priceLow: 28.00, priceHigh: 45.00, capacity: "8,000 pieces/month", leadTime: "40-55 days" },
  { name: "Cotton Linen Casual Blazer", material: "Cotton-Linen Blend", gsm: "220-260", sizeRange: "38-54", moq: 100, priceLow: 22.00, priceHigh: 38.00, capacity: "8,000 pieces/month", leadTime: "35-50 days" },
  { name: "Compression Active T-Shirt", material: "Polyester-Spandex", gsm: "160-180", sizeRange: "S-4XL", moq: 500, priceLow: 3.00, priceHigh: 6.00, capacity: "80,000 pieces/month", leadTime: "20-25 days" },
  { name: "Cargo Jogger Pants", material: "Cotton-Polyester Blend", gsm: "260-300", sizeRange: "S-4XL", moq: 300, priceLow: 7.50, priceHigh: 13.00, capacity: "40,000 pieces/month", leadTime: "25-35 days" },
  { name: "Pique Polo Shirt", material: "100% Cotton", gsm: "200-220", sizeRange: "S-5XL", moq: 500, priceLow: 3.00, priceHigh: 6.50, capacity: "100,000 pieces/month", leadTime: "20-30 days" },
  { name: "Stretch Fit Denim Jacket", material: "Denim", gsm: "340-380", sizeRange: "S-4XL", moq: 200, priceLow: 15.00, priceHigh: 28.00, capacity: "15,000 pieces/month", leadTime: "30-45 days" },
  { name: "Merino Wool Crew Neck", material: "Wool", gsm: "180-200", sizeRange: "S-4XL", moq: 200, priceLow: 12.00, priceHigh: 22.00, capacity: "15,000 pieces/month", leadTime: "30-40 days" },
  { name: "Indian Cotton Kurta", material: "100% Cotton", gsm: "120-150", sizeRange: "S-5XL", moq: 200, priceLow: 5.00, priceHigh: 10.00, capacity: "25,000 pieces/month", leadTime: "20-30 days" },
  { name: "Recycled Polyester Rain Jacket", material: "Recycled Polyester", gsm: "150-180", sizeRange: "S-4XL", moq: 200, priceLow: 14.00, priceHigh: 25.00, capacity: "15,000 pieces/month", leadTime: "35-45 days" },
  { name: "Sports Training Shorts", material: "Polyester", gsm: "140-160", sizeRange: "S-5XL", moq: 500, priceLow: 3.00, priceHigh: 5.50, capacity: "80,000 pieces/month", leadTime: "15-25 days" },
  { name: "Nehru Jacket - Ethnic Wear", material: "Cotton-Polyester Blend", gsm: "220-260", sizeRange: "38-52", moq: 100, priceLow: 18.00, priceHigh: 32.00, capacity: "8,000 pieces/month", leadTime: "30-40 days" },
  { name: "Regular Fit Cargo Pants", material: "Cotton-Polyester Blend", gsm: "260-300", sizeRange: "30-48", moq: 300, priceLow: 7.00, priceHigh: 12.00, capacity: "50,000 pieces/month", leadTime: "25-35 days" },
  { name: "Men's Silk Tie & Handkerchief Set", material: "Silk", gsm: "60-80", sizeRange: "One Size", moq: 500, priceLow: 2.00, priceHigh: 4.50, capacity: "100,000 pieces/month", leadTime: "15-20 days" },
];

const womensProducts = [
  { name: "Flowy Maxi Dress", material: "Viscose", gsm: "120-140", sizeRange: "XS-3XL", moq: 200, priceLow: 8.00, priceHigh: 16.00, capacity: "25,000 pieces/month", leadTime: "25-35 days" },
  { name: "Basic Cotton Cami Top", material: "100% Cotton", gsm: "120-140", sizeRange: "XS-3XL", moq: 500, priceLow: 2.50, priceHigh: 5.00, capacity: "80,000 pieces/month", leadTime: "15-25 days" },
  { name: "High-Waisted Yoga Leggings", material: "Polyester-Spandex", gsm: "240-280", sizeRange: "XS-4XL", moq: 300, priceLow: 5.00, priceHigh: 9.00, capacity: "60,000 pieces/month", leadTime: "20-30 days" },
  { name: "Silk Blend Evening Gown", material: "Silk", gsm: "80-100", sizeRange: "XS-3XL", moq: 50, priceLow: 45.00, priceHigh: 85.00, capacity: "3,000 pieces/month", leadTime: "45-60 days" },
  { name: "Linen Relaxed Blazer", material: "Linen", gsm: "200-240", sizeRange: "XS-4XL", moq: 100, priceLow: 18.00, priceHigh: 32.00, capacity: "8,000 pieces/month", leadTime: "30-45 days" },
  { name: "Embroidered Cotton Kurta Set", material: "100% Cotton", gsm: "120-150", sizeRange: "XS-5XL", moq: 200, priceLow: 7.00, priceHigh: 14.00, capacity: "20,000 pieces/month", leadTime: "30-40 days" },
  { name: "Denim Mini Skirt", material: "Denim", gsm: "300-360", sizeRange: "24-36", moq: 300, priceLow: 6.00, priceHigh: 11.00, capacity: "30,000 pieces/month", leadTime: "25-35 days" },
  { name: "Cashmere Wrap Cardigan", material: "Cashmere", gsm: "180-220", sizeRange: "XS-3XL", moq: 100, priceLow: 32.00, priceHigh: 55.00, capacity: "5,000 pieces/month", leadTime: "40-55 days" },
  { name: "Printed Georgette Blouse", material: "Polyester", gsm: "80-100", sizeRange: "XS-3XL", moq: 300, priceLow: 4.00, priceHigh: 7.50, capacity: "40,000 pieces/month", leadTime: "20-30 days" },
  { name: "Active Sports Bra", material: "Polyester-Spandex", gsm: "180-220", sizeRange: "XS-4XL", moq: 500, priceLow: 3.50, priceHigh: 7.00, capacity: "60,000 pieces/month", leadTime: "20-30 days" },
  { name: "Trench Coat - Double Breasted", material: "Cotton-Polyester Blend", gsm: "280-340", sizeRange: "XS-4XL", moq: 100, priceLow: 25.00, priceHigh: 45.00, capacity: "6,000 pieces/month", leadTime: "40-55 days" },
  { name: "Bamboo Cotton Lounge Set", material: "Bamboo Cotton", gsm: "180-220", sizeRange: "XS-4XL", moq: 200, priceLow: 12.00, priceHigh: 22.00, capacity: "15,000 pieces/month", leadTime: "25-35 days" },
  { name: "High Slit Midi Skirt", material: "Rayon", gsm: "140-180", sizeRange: "XS-3XL", moq: 200, priceLow: 6.00, priceHigh: 11.00, capacity: "20,000 pieces/month", leadTime: "20-30 days" },
  { name: "Organic Cotton Baby Doll Top", material: "Organic Cotton", gsm: "120-140", sizeRange: "XS-3XL", moq: 300, priceLow: 4.00, priceHigh: 8.00, capacity: "35,000 pieces/month", leadTime: "20-30 days" },
  { name: "Embellished Evening Top", material: "Silk", gsm: "80-120", sizeRange: "XS-3XL", moq: 100, priceLow: 15.00, priceHigh: 28.00, capacity: "8,000 pieces/month", leadTime: "30-40 days" },
  { name: "Wide Leg Palazzo Pants", material: "Viscose", gsm: "200-240", sizeRange: "XS-4XL", moq: 200, priceLow: 8.00, priceHigh: 15.00, capacity: "20,000 pieces/month", leadTime: "25-35 days" },
  { name: "Modal Nightgown Set", material: "Modal", gsm: "120-150", sizeRange: "XS-4XL", moq: 200, priceLow: 8.00, priceHigh: 16.00, capacity: "20,000 pieces/month", leadTime: "20-30 days" },
  { name: "Faux Leather Biker Jacket", material: "Polyester", gsm: "200-240", sizeRange: "XS-4XL", moq: 100, priceLow: 20.00, priceHigh: 38.00, capacity: "8,000 pieces/month", leadTime: "35-45 days" },
  { name: "Pleated Tennis Skirt", material: "Polyester", gsm: "180-220", sizeRange: "XS-4XL", moq: 300, priceLow: 5.00, priceHigh: 9.00, capacity: "40,000 pieces/month", leadTime: "20-30 days" },
  { name: "Anarkali Churidar Set", material: "Cotton-Polyester Blend", gsm: "140-180", sizeRange: "XS-5XL", moq: 150, priceLow: 12.00, priceHigh: 22.00, capacity: "12,000 pieces/month", leadTime: "30-40 days" },
  { name: "Recycled Nylon Puffer Vest", material: "Nylon", gsm: "120-150", sizeRange: "XS-4XL", moq: 200, priceLow: 15.00, priceHigh: 28.00, capacity: "10,000 pieces/month", leadTime: "30-45 days" },
  { name: "Tencel Wrap Dress", material: "Tencel", gsm: "160-200", sizeRange: "XS-4XL", moq: 200, priceLow: 10.00, priceHigh: 18.00, capacity: "15,000 pieces/month", leadTime: "25-35 days" },
  { name: "Hemp Blend Utility Jumpsuit", material: "Hemp Cotton Blend", gsm: "220-260", sizeRange: "XS-4XL", moq: 100, priceLow: 18.00, priceHigh: 32.00, capacity: "8,000 pieces/month", leadTime: "30-40 days" },
  { name: "Cotton Spandex Skinny Jeans", material: "Cotton-Spandex", gsm: "280-340", sizeRange: "24-38", moq: 300, priceLow: 7.00, priceHigh: 13.00, capacity: "40,000 pieces/month", leadTime: "25-35 days" },
  { name: "Hand-Blocked Print Cotton Dress", material: "100% Cotton", gsm: "120-150", sizeRange: "XS-4XL", moq: 100, priceLow: 12.00, priceHigh: 22.00, capacity: "10,000 pieces/month", leadTime: "30-45 days" },
];

const stockLotProducts = [
  { name: "Premium Cotton T-Shirts Bulk Lot", material: "100% Cotton", gsm: "180", sizeRange: "M-3XL", clearPrice: 1.80, origPrice: 4.50, avail: 25000, remain: 15000, loc: "Dhaka, Bangladesh", minLot: 1000 },
  { name: "Denim Jeans Seasonal Overrun", material: "Denim", gsm: "360", sizeRange: "30-40", clearPrice: 5.00, origPrice: 12.00, avail: 8000, remain: 3500, loc: "Karachi, Pakistan", minLot: 500 },
  { name: "Fashion Tops Export Surplus", material: "Viscose", gsm: "140", sizeRange: "S-2XL", clearPrice: 2.20, origPrice: 6.50, avail: 15000, remain: 12000, loc: "Ho Chi Minh City, Vietnam", minLot: 500 },
  { name: "Winter Jackets Closeout", material: "Polyester", gsm: "280", sizeRange: "M-4XL", clearPrice: 8.00, origPrice: 28.00, avail: 3000, remain: 1800, loc: "Istanbul, Turkey", minLot: 200 },
  { name: "Kids T-Shirts Assorted Colors", material: "100% Cotton", gsm: "160", sizeRange: "2-14Y", clearPrice: 1.20, origPrice: 3.50, avail: 50000, remain: 42000, loc: "Dhaka, Bangladesh", minLot: 2000 },
  { name: "Ladies Handbags (Fashion Acc.)", material: "Polyester", gsm: "N/A", sizeRange: "One Size", clearPrice: 2.50, origPrice: 8.00, avail: 6000, remain: 4500, loc: "Shenzhen, China", minLot: 300 },
  { name: "Polo Shirts - Mixed Colors", material: "Cotton-Polyester Blend", gsm: "200", sizeRange: "S-5XL", clearPrice: 2.00, origPrice: 5.50, avail: 20000, remain: 18500, loc: "Faisalabad, Pakistan", minLot: 1000 },
  { name: "Silk Scarves Luxury Grade", material: "Silk", gsm: "60", sizeRange: "One Size", clearPrice: 3.00, origPrice: 12.00, avail: 5000, remain: 3200, loc: "Xiamen, China", minLot: 200 },
  { name: "Sweatshirts - Heavy Weight", material: "100% Cotton", gsm: "320", sizeRange: "S-4XL", clearPrice: 3.50, origPrice: 10.00, avail: 12000, remain: 9800, loc: "Lahore, Pakistan", minLot: 500 },
  { name: "Lingerie Sets - New With Tags", material: "Nylon", gsm: "80", sizeRange: "S-2XL", clearPrice: 1.50, origPrice: 6.00, avail: 30000, remain: 22000, loc: "Ningbo, China", minLot: 1000 },
  { name: "Activewear Sets (Top + Legging)", material: "Polyester-Spandex", gsm: "240", sizeRange: "XS-3XL", clearPrice: 4.50, origPrice: 15.00, avail: 8000, remain: 6500, loc: "Bangalore, India", minLot: 300 },
  { name: "Formal Shirts - Premium Quality", material: "Cotton-Polyester Blend", gsm: "130", sizeRange: "38-48", clearPrice: 3.00, origPrice: 9.00, avail: 15000, remain: 11000, loc: "Ahmedabad, India", minLot: 500 },
  { name: "Hoodies & Sweatsuits Bundle", material: "Cotton-Polyester Blend", gsm: "300", sizeRange: "S-5XL", clearPrice: 5.00, origPrice: 16.00, avail: 10000, remain: 7200, loc: "Dhaka, Bangladesh", minLot: 500 },
  { name: "Summer Dresses Bulk Lot", material: "Cotton", gsm: "140", sizeRange: "XS-3XL", clearPrice: 3.00, origPrice: 10.00, avail: 18000, remain: 14000, loc: "Ho Chi Minh City, Vietnam", minLot: 500 },
  { name: "Leather Belt Accessories", material: "Leather", gsm: "N/A", sizeRange: "28-42", clearPrice: 1.00, origPrice: 4.00, avail: 40000, remain: 35000, loc: "Sialkot, Pakistan", minLot: 2000 },
];

function generateProducts(): Product[] {
  const products: Product[] = [];
  let id = 1;

  // Generate Men's products
  mensProducts.forEach((prod, idx) => {
    const colors = colorVariants[idx % colorVariants.length];
    const supplier = supplierRefs[idx % supplierRefs.length];
    const cat = "Men's Fashion";
    const subcat = mensSubcategories[idx % mensSubcategories.length];
    const images = imageUrls[cat].map((url, i) => ({
      url: i === 0 ? url : imageUrls[cat][(idx + i) % imageUrls[cat].length],
      alt: prod.name
    }));
    
    products.push({
      id: `prod-${String(id++).padStart(4, '0')}`,
      name: prod.name,
      description: `High-quality ${prod.name.toLowerCase()} manufactured by ${supplier.name}. Made from ${prod.material.toLowerCase()} with GSM ${prod.gsm}. Suitable for wholesale and bulk orders with competitive pricing. Available in multiple sizes and color variants. Export quality with full certifications.`,
      category: cat,
      subcategory: subcat,
      images,
      colors: colors.map(c => ({ name: c.name, hex: c.hex })),
      moq: prod.moq,
      wholesalePrice: prod.priceLow,
      wholesalePriceRange: { min: prod.priceLow, max: prod.priceHigh },
      currency: "USD",
      exportReady: idx % 5 !== 3,
      countryOfOrigin: supplier.country,
      oemAvailable: idx % 4 !== 1,
      odmAvailable: idx % 6 !== 2,
      stockAvailable: idx % 7 !== 4,
      stockQuantity: Math.floor(Math.random() * 5000) + 500,
      material: prod.material,
      gsm: prod.gsm,
      sizeRange: prod.sizeRange,
      productionCapacityPerMonth: prod.capacity,
      leadTime: prod.leadTime,
      packagingDetails: packagingOptions[idx % packagingOptions.length],
      certifications: ["OEKO-TEX", "ISO 9001", "BCI"].slice(0, (idx % 3) + 1),
      factoryLocation: supplier.country === "Bangladesh" ? "Dhaka, Bangladesh" : 
                        supplier.country === "China" ? `${["Shanghai", "Ningbo", "Guangzhou", "Shenzhen"][idx % 4]}, China` :
                        supplier.country === "India" ? `${["Mumbai", "Delhi", "Tirupur", "Ahmedabad"][idx % 4]}, India` :
                        supplier.country === "Vietnam" ? "Ho Chi Minh City, Vietnam" :
                        supplier.country === "Turkey" ? `${["Istanbul", "Bursa", "Izmir"][idx % 3]}, Turkey` :
                        `${["Karachi", "Lahore", "Faisalabad"][idx % 3]}, Pakistan`,
      availableShippingMethods: shippingMethods.slice(0, (idx % 5) + 3),
      hsCode: hsCodes[idx % hsCodes.length],
      paymentTerms: paymentTerms.slice(0, (idx % 4) + 2),
      sampleAvailable: idx % 3 !== 2,
      sampleLeadTime: `${(idx % 7) + 3}-${(idx % 7) + 7} days`,
      sampleCost: idx % 2 === 0 ? "Free sample available" : `$${(idx % 5) * 5 + 10} per set`,
      sustainabilityCompliance: idx % 4 === 0,
      qualityInspectionStatus: idx % 7 === 4 ? "pending" : idx % 11 === 0 ? "failed" : "passed",
      supplierId: supplier.id,
      supplierName: supplier.name,
      supplierLogo: supplier.logo,
      supplierCountry: supplier.country,
      supplierRating: supplier.rating,
      featured: idx < 8,
      discount: idx % 5 === 0 ? 15 : idx % 7 === 0 ? 10 : undefined,
      tags: [cat, subcat, supplier.country, prod.material, "wholesale", prod.moq <= 200 ? "low-moq" : "bulk"],
      createdAt: new Date(2024, Math.floor(idx / 2) % 12, (idx % 28) + 1).toISOString(),
      updatedAt: new Date(2025, Math.floor(idx / 3) % 12, (idx % 28) + 1).toISOString(),
      views: Math.floor(Math.random() * 5000) + 100,
      inquiries: Math.floor(Math.random() * 200) + 10,
    });
  });

  // Generate Women's products
  womensProducts.forEach((prod, idx) => {
    const colors = colorVariants[(idx + 2) % colorVariants.length];
    const supplier = supplierRefs[(idx + 5) % supplierRefs.length];
    const cat = "Women's Fashion";
    const subcat = womensSubcategories[idx % womensSubcategories.length];
    
    products.push({
      id: `prod-${String(id++).padStart(4, '0')}`,
      name: prod.name,
      description: `Premium quality ${prod.name.toLowerCase()} crafted by ${supplier.name}. Features high-grade ${prod.material.toLowerCase()} with GSM ${prod.gsm}. Perfect for retail chains, boutiques, and fashion brands. Available for OEM/ODM orders.`,
      category: cat,
      subcategory: subcat,
      images: imageUrls[cat].map((url, i) => ({
        url: i === 0 ? url : imageUrls[cat][(idx + i) % imageUrls[cat].length],
        alt: prod.name
      })),
      colors: colors.map(c => ({ name: c.name, hex: c.hex })),
      moq: prod.moq,
      wholesalePrice: prod.priceLow,
      wholesalePriceRange: { min: prod.priceLow, max: prod.priceHigh },
      currency: "USD",
      exportReady: idx % 3 !== 1,
      countryOfOrigin: supplier.country,
      oemAvailable: idx % 3 !== 0,
      odmAvailable: idx % 5 !== 2,
      stockAvailable: true,
      stockQuantity: Math.floor(Math.random() * 3000) + 200,
      material: prod.material,
      gsm: prod.gsm,
      sizeRange: prod.sizeRange,
      productionCapacityPerMonth: prod.capacity,
      leadTime: prod.leadTime,
      packagingDetails: packagingOptions[(idx + 3) % packagingOptions.length],
      certifications: ["OEKO-TEX", "GOTS", "Fair Trade"].slice(0, (idx % 3) + 1),
      factoryLocation: `${supplier.country === "Bangladesh" ? "Dhaka" : supplier.country === "China" ? "Ningbo" : supplier.country === "India" ? "Delhi" : supplier.country === "Vietnam" ? "Hanoi" : supplier.country === "Turkey" ? "Istanbul" : "Lahore"}, ${supplier.country}`,
      availableShippingMethods: shippingMethods.slice(0, (idx % 4) + 2),
      hsCode: hsCodes[(idx + 3) % hsCodes.length],
      paymentTerms: paymentTerms.slice(0, (idx % 3) + 2),
      sampleAvailable: true,
      sampleLeadTime: `${(idx % 5) + 5}-${(idx % 5) + 10} days`,
      sampleCost: idx % 3 === 0 ? "Free sample available" : "$25 per sample set",
      sustainabilityCompliance: idx % 2 === 0,
      qualityInspectionStatus: idx % 6 === 3 ? "pending" : "passed",
      supplierId: supplier.id,
      supplierName: supplier.name,
      supplierLogo: supplier.logo,
      supplierCountry: supplier.country,
      supplierRating: supplier.rating,
      featured: idx < 6,
      discount: idx % 4 === 0 ? 12 : undefined,
      tags: [cat, subcat, supplier.country, prod.material, "wholesale", "fashion"],
      createdAt: new Date(2024, Math.floor(idx / 3) % 12, (idx % 28) + 1).toISOString(),
      updatedAt: new Date(2025, Math.floor(idx / 4) % 12, (idx % 28) + 1).toISOString(),
      views: Math.floor(Math.random() * 4000) + 100,
      inquiries: Math.floor(Math.random() * 150) + 10,
    });
  });

  return products;
}

export const products = generateProducts();
