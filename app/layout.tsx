import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "@xyflow/react/dist/style.css";
import "./globals.css";
import { profile, asset } from "@/lib/content";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbmono", display: "swap" });

const description =
  "Aniket Dabade: Odoo 19 certified ERP Implementation Consultant. 5 end-to-end Odoo implementations and 3 support projects for international clients, plus Oracle NetSuite experience. Business analysis, solution design, delivery leadership.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.portfolio.replace(/\/Portfolio$/, "")),
  title: "Aniket Dabade | ERP Implementation & Odoo Functional Consultant",
  description,
  keywords: ["Odoo Functional Consultant", "ERP Implementation Consultant", "Oracle NetSuite", "Business Analyst", "Odoo 19 Certified", "Pune"],
  authors: [{ name: profile.name }],
  openGraph: {
    type: "profile",
    title: "Aniket Dabade | ERP Implementation Consultant",
    description,
    url: profile.portfolio,
  },
  twitter: { card: "summary", title: "Aniket Dabade | ERP Implementation Consultant", description },
  icons: { icon: asset("/favicon.svg") },
};

export const viewport: Viewport = { themeColor: "#05070f", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "ERP Implementation Consultant",
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" },
  sameAs: [profile.linkedin, profile.github].filter(Boolean),
  knowsAbout: ["Odoo", "Oracle NetSuite", "ERP Implementation", "Business Analysis", "Order-to-Cash", "Procure-to-Pay"],
  alumniOf: "Thakur College of Engineering and Technology",
  hasCredential: { "@type": "EducationalOccupationalCredential", name: "Odoo 19 Functional Certification" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} ${mono.variable}`}>
      <body className="bg-canvas min-h-screen font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-electric focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
