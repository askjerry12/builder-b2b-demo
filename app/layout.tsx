import type { Metadata } from "next";
import { builder } from "@builder.io/sdk";
import { BuilderSection } from "../components/BuilderSection";
import "./globals.css";

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!);

export const metadata: Metadata = {
  title: "FlowStack — Enterprise Platform",
  description: "The modern enterprise platform for B2B teams",
};

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <a href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="text-xl font-bold text-gray-900">FlowStack</span>
            </a>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition">Product</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition">Solutions</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition">Pricing</a>
              <a href="/blog" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition">Blog</a>
              <a href="/resources" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition">Resources</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition">Docs</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition">Enterprise</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition">Sign In</a>
            <a href="#" className="bg-brand-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-brand-700 transition">
              Start Free Trial
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const cols = [
    { title: "Product", links: ["Features", "Integrations", "Pricing", "Changelog", "API Docs"] },
    { title: "Company", links: ["About", "Blog", "Careers", "Press", "Partners"] },
    { title: "Resources", links: ["Documentation", "Guides", "Webinars", "Case Studies", "Community"] },
    { title: "Legal", links: ["Privacy", "Terms", "Security", "GDPR", "SOC 2"] },
  ];

  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="text-lg font-bold text-white">FlowStack</span>
            </div>
            <p className="text-sm">The modern platform for enterprise B2B teams.</p>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white mb-3">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l}><a href="#" className="text-sm hover:text-white transition">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 text-sm text-center">
          © {new Date().getFullYear()} FlowStack, Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const announcementBar = await builder.get("announcement-bar").toPromise().catch(() => null);

  return (
    <html lang="en">
      <body className="antialiased">
        {announcementBar && <BuilderSection content={announcementBar} model="announcement-bar" />}
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
