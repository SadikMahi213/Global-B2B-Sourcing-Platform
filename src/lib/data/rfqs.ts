import { RFQ } from "../types";

const categoryOptions = ["Men's Fashion", "Women's Fashion", "Stock Lot"] as const;

export const rfqs: RFQ[] = [
  {
    id: "rfq-001",
    productName: "Premium Cotton T-Shirts",
    buyerId: "user-001",
    buyerName: "Sarah Chen",
    buyerCompany: "Global Fashion Retail Ltd",
    buyerCountry: "USA",
    supplierId: "sup-001",
    supplierName: "Dhaka Garments Export Ltd",
    quantity: 10000, unit: "pieces", targetPrice: 3.50, currency: "USD",
    deliveryCountry: "USA",
    requirements: "Need GOTS certified organic cotton, 180 GSM, sizes S-3XL. Must be tagless with eco-friendly packaging.",
    status: "quoted", createdAt: "2025-01-15", updatedAt: "2025-01-20",
    responses: [{ id: "rsp-001", rfqId: "rfq-001", supplierId: "sup-001", supplierName: "Dhaka Garments Export Ltd", quotedPrice: 3.80, currency: "USD", deliveryTime: "35 days", paymentTerms: ["T/T (30% deposit, 70% before shipment)"], message: "We can offer GOTS certified organic cotton at this price.", createdAt: "2025-01-18", updatedAt: "2025-01-18", status: "pending" }],
    category: "Men's Fashion"
  },
  {
    id: "rfq-002", productName: "Denim Jeans - Classic Fit", buyerId: "user-001", buyerName: "Sarah Chen", buyerCompany: "Global Fashion Retail Ltd", buyerCountry: "USA",
    supplierId: "sup-006", supplierName: "Lahore Textile Mills", quantity: 5000, unit: "pairs", targetPrice: 9.50, currency: "USD",
    deliveryCountry: "USA", requirements: "Classic 5-pocket style, 12oz denim, dark wash. Sizes 30-42.",
    status: "pending", createdAt: "2025-01-22", updatedAt: "2025-01-22",
    responses: [], category: "Men's Fashion"
  },
  {
    id: "rfq-003", productName: "Silk Evening Gowns", buyerId: "user-002", buyerName: "James Okafor", buyerCompany: "African Styles Importers", buyerCountry: "Nigeria",
    supplierId: "sup-009", supplierName: "Delhi Couture Creations", quantity: 500, unit: "pieces", targetPrice: 55.00, currency: "USD",
    deliveryCountry: "Nigeria", requirements: "Luxury silk with hand embroidery. Sizes XS-3XL. Champagne and Navy colors.",
    status: "won", createdAt: "2024-12-10", updatedAt: "2025-01-05",
    responses: [{ id: "rsp-003", rfqId: "rfq-003", supplierId: "sup-009", supplierName: "Delhi Couture Creations", quotedPrice: 58.00, currency: "USD", deliveryTime: "50 days", paymentTerms: ["T/T (50% deposit, 50% balance)"], message: "We specialize in hand-embroidered silk gowns.", createdAt: "2024-12-15", updatedAt: "2024-12-20", status: "accepted" }],
    category: "Women's Fashion"
  },
  {
    id: "rfq-004", productName: "Performance Polo Shirts", buyerId: "user-003", buyerName: "Maria Gonzalez", buyerCompany: "Moda Europa S.L.", buyerCountry: "Spain",
    supplierId: "sup-008", supplierName: "Shenzhen Apparel Co", quantity: 15000, unit: "pieces", targetPrice: 4.00, currency: "USD",
    deliveryCountry: "Spain", requirements: "Moisture-wicking pique fabric, 220 GSM. Sizes S-5XL. Corporate colors.",
    status: "negotiating", createdAt: "2025-01-10", updatedAt: "2025-01-25",
    responses: [
      { id: "rsp-004a", rfqId: "rfq-004", supplierId: "sup-008", supplierName: "Shenzhen Apparel Co", quotedPrice: 4.50, currency: "USD", deliveryTime: "25 days", paymentTerms: ["T/T (30% deposit, 70% before shipment)"], message: "Can do moisture-wicking pique.", createdAt: "2025-01-14", updatedAt: "2025-01-14", status: "countered" },
      { id: "rsp-004b", rfqId: "rfq-004", supplierId: "sup-004", supplierName: "Hanoi Textile & Garment", quotedPrice: 4.20, currency: "USD", deliveryTime: "30 days", paymentTerms: ["T/T (30% deposit, 70% before shipment)"], message: "We offer better pricing.", createdAt: "2025-01-16", updatedAt: "2025-01-16", status: "pending" }
    ],
    category: "Men's Fashion"
  },
  {
    id: "rfq-005", productName: "Yoga Leggings - High Waist", buyerId: "user-001", buyerName: "Sarah Chen", buyerCompany: "Global Fashion Retail Ltd", buyerCountry: "USA",
    supplierId: "sup-023", supplierName: "Bangalore Tech Wear", quantity: 8000, unit: "pieces", targetPrice: 5.50, currency: "USD",
    deliveryCountry: "USA", requirements: "High-waist, squat-proof, 4-way stretch. Polyester-Spandex 280 GSM. Sizes XS-4XL.",
    status: "quoted", createdAt: "2025-01-18", updatedAt: "2025-01-23",
    responses: [{ id: "rsp-005", rfqId: "rfq-005", supplierId: "sup-023", supplierName: "Bangalore Tech Wear", quotedPrice: 6.00, currency: "USD", deliveryTime: "30 days", paymentTerms: ["T/T (30% deposit, 70% before shipment)"], message: "Our squat-proof leggings are top quality.", createdAt: "2025-01-21", updatedAt: "2025-01-21", status: "pending" }],
    category: "Women's Fashion"
  },
  {
    id: "rfq-006", productName: "Casual Linen Shirts", buyerId: "user-003", buyerName: "Maria Gonzalez", buyerCompany: "Moda Europa S.L.", buyerCountry: "Spain",
    supplierId: "sup-005", supplierName: "Istanbul Moda Tekstil", quantity: 3000, unit: "pieces", targetPrice: 7.00, currency: "USD",
    deliveryCountry: "Spain", requirements: "100% linen, relaxed fit, S-3XL. White, Blue, Pink.",
    status: "lost", createdAt: "2024-11-20", updatedAt: "2024-12-15",
    responses: [{ id: "rsp-006", rfqId: "rfq-006", supplierId: "sup-005", supplierName: "Istanbul Moda Tekstil", quotedPrice: 8.50, currency: "USD", deliveryTime: "35 days", paymentTerms: ["T/T (30% deposit, 70% before shipment)"], message: "Premium Turkish linen.", createdAt: "2024-11-28", updatedAt: "2024-12-10", status: "rejected" }],
    category: "Men's Fashion"
  },
  {
    id: "rfq-007", productName: "Kids School Uniforms", buyerId: "user-002", buyerName: "James Okafor", buyerCompany: "African Styles Importers", buyerCountry: "Nigeria",
    supplierId: "sup-028", supplierName: "Bangladesh Uniform Manufacturing", quantity: 50000, unit: "sets", targetPrice: 4.50, currency: "USD",
    deliveryCountry: "Nigeria", requirements: "Full school uniform sets (shirt + pant/skirt). Cotton-poly blend. Sizes 4-16 years.",
    status: "pending", createdAt: "2025-01-25", updatedAt: "2025-01-25",
    responses: [], category: "Men's Fashion"
  },
  {
    id: "rfq-008", productName: "Embroidered Kurti Sets", buyerId: "user-001", buyerName: "Sarah Chen", buyerCompany: "Global Fashion Retail Ltd", buyerCountry: "USA",
    supplierId: "sup-013", supplierName: "Jaipur Handloom Exports", quantity: 2000, unit: "sets", targetPrice: 8.00, currency: "USD",
    deliveryCountry: "USA", requirements: "Hand-block printed cotton kurti with straight pants. Sizes S-4XL.",
    status: "quoted", createdAt: "2025-01-12", updatedAt: "2025-01-19",
    responses: [{ id: "rsp-008", rfqId: "rfq-008", supplierId: "sup-013", supplierName: "Jaipur Handloom Exports", quotedPrice: 9.00, currency: "USD", deliveryTime: "30 days", paymentTerms: ["T/T (50% deposit, 50% balance)"], message: "Authentic Jaipur block prints.", createdAt: "2025-01-16", updatedAt: "2025-01-16", status: "pending" }],
    category: "Women's Fashion"
  },
  {
    id: "rfq-009", productName: "Wool Blend Overcoats", buyerId: "user-003", buyerName: "Maria Gonzalez", buyerCompany: "Moda Europa S.L.", buyerCountry: "Spain",
    supplierId: "sup-014", supplierName: "Ningbo Fashion Manufacturing", quantity: 2000, unit: "pieces", targetPrice: 35.00, currency: "USD",
    deliveryCountry: "Spain", requirements: "70/30 wool-polyester blend. Classic double-breasted style. Sizes 46-60.",
    status: "negotiating", createdAt: "2025-01-05", updatedAt: "2025-01-28",
    responses: [{ id: "rsp-009", rfqId: "rfq-009", supplierId: "sup-014", supplierName: "Ningbo Fashion Manufacturing", quotedPrice: 38.00, currency: "USD", deliveryTime: "50 days", paymentTerms: ["T/T (30% deposit, 70% before shipment)"], message: "We export to major EU brands.", createdAt: "2025-01-10", updatedAt: "2025-01-15", status: "countered" }],
    category: "Men's Fashion"
  },
  {
    id: "rfq-010", productName: "Organic Baby Bodysuits", buyerId: "user-001", buyerName: "Sarah Chen", buyerCompany: "Global Fashion Retail Ltd", buyerCountry: "USA",
    supplierId: "sup-015", supplierName: "Bangladesh Eco Garments", quantity: 20000, unit: "pieces", targetPrice: 1.80, currency: "USD",
    deliveryCountry: "USA", requirements: "GOTS certified organic cotton. Snap closure. Sizes 0-24 months.",
    status: "won", createdAt: "2024-12-01", updatedAt: "2025-01-10",
    responses: [{ id: "rsp-010", rfqId: "rfq-010", supplierId: "sup-015", supplierName: "Bangladesh Eco Garments", quotedPrice: 2.00, currency: "USD", deliveryTime: "30 days", paymentTerms: ["T/T (30% deposit, 70% before shipment)"], message: "GOTS certified organic cotton.", createdAt: "2024-12-05", updatedAt: "2024-12-10", status: "accepted" }],
    category: "Women's Fashion"
  },
];

// Generate additional 40 RFQs
const additionalProducts = [
  "Cotton Polo Shirts", "Slim Fit Chinos", "Denim Jackets", "Silk Blouses",
  "Activewear Sets", "Winter Puffer Jackets", "Linen Dresses", "Cashmere Sweaters",
  "Sports Bras", "Cargo Shorts", "Formal Blazers", "Knit Cardigans",
  "Swimwear Collection", "Leather Bags", "Fashion Sneakers", "Bomber Jackets",
  "Maxi Dresses", "Tailored Suits", "Twill Shirts", "Hooded Sweatshirts",
  "Pleated Skirts", "Chino Shorts", "Raincoats", "Tank Tops",
  "Jogger Pants", "Denim Shorts", "Track Jackets", "Flannel Shirts",
  "V-Neck Sweaters", "Canvas Tote Bags", "Beach Shorts", "Sports Jerseys",
  "Baseball Caps", "Silk Scarves", "Socks Bulk", "Underwear Sets",
  "Nightwear Sets", "Bathrobes", "Aprons", "Face Masks"
];

const statusOptions = ["pending", "quoted", "negotiating", "won", "lost", "cancelled"] as const;
const companyNames = ["Global Fashion Retail Ltd", "African Styles Importers", "Moda Europa S.L.", "StyleCraft EU", "Fashion Forward Inc", "Retail Giant Corp"];
const buyerNames = ["Sarah Chen", "James Okafor", "Maria Gonzalez", "Anna Schmidt", "David Kim", "Fatima Al-Rashid"];
const countryNames = ["USA", "UK", "Germany", "France", "Spain", "Nigeria", "UAE", "Australia", "Canada", "Italy"];
const supplierNames = [
  "Dhaka Garments Export Ltd", "Shanghai Textile Group", "Mumbai Fashion House", "Hanoi Textile & Garment",
  "Istanbul Moda Tekstil", "Lahore Textile Mills", "Chittagong Knitwear Ltd", "Shenzhen Apparel Co",
  "Delhi Couture Creations", "Ho Chi Minh Garments", "Bursa Cotton Textiles", "Karachi Denim Works",
  "Jaipur Handloom Exports", "Ningbo Fashion Manufacturing", "Bangladesh Eco Garments"
];

additionalProducts.forEach((name, idx) => {
  const si = idx % 15;
  const ci = idx % 6;
  const co = idx % 10;
  const statusVal = (idx % 6);
  const status = statusOptions[statusVal];
  const hasResponse = ["quoted", "negotiating", "won", "lost"].includes(status);
  rfqs.push({
    id: `rfq-${String(idx + 11).padStart(3, '0')}`,
    productName: name,
    buyerId: ["user-001", "user-002", "user-003", "user-004", "user-005", "user-006"][ci],
    buyerName: buyerNames[ci],
    buyerCompany: companyNames[ci],
    buyerCountry: countryNames[co],
    supplierId: `sup-${String(si + 1).padStart(3, '0')}`,
    supplierName: supplierNames[si],
    quantity: Math.floor(Math.random() * 20000) + 500,
    unit: "pieces",
    targetPrice: Math.round((Math.random() * 30 + 2) * 100) / 100,
    currency: "USD",
    deliveryCountry: countryNames[(co + 3) % 10],
    requirements: `Looking for ${name.toLowerCase()} with competitive pricing. OEM capability preferred. Need samples for quality check.`,
    status,
    createdAt: new Date(2025, idx % 12, (idx % 28) + 1).toISOString(),
    updatedAt: new Date(2025, (idx + 1) % 12, (idx % 28) + 1).toISOString(),
    responses: hasResponse ? [{
      id: `rsp-${String(idx + 11).padStart(3, '0')}`,
      rfqId: `rfq-${String(idx + 11).padStart(3, '0')}`,
      supplierId: `sup-${String(si + 1).padStart(3, '0')}`,
      supplierName: supplierNames[si],
      quotedPrice: Math.round((Math.random() * 15 + 3) * 100) / 100,
      currency: "USD",
      deliveryTime: `${Math.floor(Math.random() * 30) + 20} days`,
      paymentTerms: ["T/T (30% deposit, 70% before shipment)"],
      message: `Thank you for the inquiry. We can offer competitive pricing for ${name.toLowerCase()}.`,
      createdAt: new Date(2025, idx % 12, (idx % 28) + 3).toISOString(),
      updatedAt: new Date(2025, idx % 12, (idx % 28) + 5).toISOString(),
      status: status === "won" ? "accepted" : status === "lost" ? "rejected" : "pending"
    }] : [],
    category: categoryOptions[idx % 3]
  });
});
