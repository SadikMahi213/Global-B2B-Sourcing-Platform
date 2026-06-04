import Link from "next/link";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white font-bold text-xs">
                FM
              </div>
              <span className="text-lg font-bold text-white">Fashion<span className="text-blue-400">Mall</span></span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              The leading B2B marketplace connecting global fashion buyers with verified garment manufacturers and suppliers.
            </p>
            <div className="flex gap-3">
              {[ExternalLink, ExternalLink, ExternalLink, ExternalLink].map((Icon, i) => (
                <a key={i} href="#" className="flex h-8 w-8 items-center justify-center rounded-md bg-white/5 hover:bg-white/10 transition-colors">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                ["Product Catalog", "/catalog"],
                ["Supplier Directory", "/suppliers"],
                ["Stock Lots", "/stock-lots"],
                ["RFQ Marketplace", "/rfq"],
                ["Buyer Dashboard", "/buyer/dashboard"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Suppliers */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">For Suppliers</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                ["Supplier Dashboard", "/supplier/dashboard"],
                ["Manage Products", "/supplier/dashboard?tab=products"],
                ["View RFQs", "/supplier/dashboard?tab=rfqs"],
                ["Manage Inquiries", "/supplier/dashboard?tab=inquiries"],
                ["Verification", "/supplier/dashboard?tab=verification"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>123 Fashion District, New York, NY 10001, USA</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-blue-400" />
                <a href="mailto:contact@fashionmall.com" className="hover:text-white">contact@fashionmall.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-blue-400" />
                <a href="tel:+12125551234" className="hover:text-white">+1 (212) 555-1234</a>
              </li>
            </ul>
            <div className="mt-4 rounded-lg border border-gray-700 bg-gray-800/50 p-3">
              <p className="text-xs text-gray-400">
                ⚡ Free Registration • Trade Assurance • Secure Payments
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-800 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-gray-500">
              &copy; 2025 FashionMall B2B. All rights reserved. | Demo Platform
            </p>
            <div className="flex gap-4 text-xs text-gray-500">
              <a href="#" className="hover:text-gray-300">Privacy Policy</a>
              <a href="#" className="hover:text-gray-300">Terms of Service</a>
              <a href="#" className="hover:text-gray-300">Shipping Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
