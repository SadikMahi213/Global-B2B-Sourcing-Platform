import { User } from "../types";

export const users: User[] = [
  {
    id: "user-001",
    name: "Sarah Chen",
    email: "sarah.chen@fashionbuyer.com",
    role: "buyer",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Sarah",
    company: "Global Fashion Retail Ltd",
    phone: "+1 212-555-0198",
    country: "USA",
    createdAt: "2024-01-15"
  },
  {
    id: "user-002",
    name: "James Okafor",
    email: "james@africanstyles.com",
    role: "buyer",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=James",
    company: "African Styles Importers",
    phone: "+234 809-555-1234",
    country: "Nigeria",
    createdAt: "2024-02-20"
  },
  {
    id: "user-003",
    name: "Maria Gonzalez",
    email: "maria@modaeuropa.com",
    role: "buyer",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Maria",
    company: "Moda Europa S.L.",
    phone: "+34 91-555-7890",
    country: "Spain",
    createdAt: "2024-03-10"
  },
  {
    id: "user-004",
    name: "Mohammad Rahman",
    email: "m.rahman@dhakagarments.com",
    role: "supplier",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Rahman",
    company: "Dhaka Garments Export Ltd",
    phone: "+880 1712-345678",
    country: "Bangladesh",
    createdAt: "2024-01-01"
  },
  {
    id: "user-005",
    name: "Li Wei",
    email: "liwei@shanghaitextile.cn",
    role: "supplier",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Li",
    company: "Shanghai Textile Group",
    phone: "+86 21-6888-8888",
    country: "China",
    createdAt: "2024-01-05"
  },
  {
    id: "user-006",
    name: "Admin User",
    email: "admin@fashionmarketplace.com",
    role: "admin",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Admin",
    company: "Fashion Multivendor Marketplace",
    phone: "+1 555-0123",
    country: "USA",
    createdAt: "2024-01-01"
  }
];

export const currentUser: User = users[0]; // Default to first buyer for demo
