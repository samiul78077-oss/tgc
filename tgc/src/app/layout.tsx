import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thakur360.com"),
  title: {
    default: "THAKUR360 — Discover Thakurgaon Like Never Before",
    template: "%s | THAKUR360",
  },
  description:
    "THAKUR360 is your premium digital guide to Thakurgaon, Bangladesh. Explore destinations, local businesses, food, services, and events.",
  keywords: [
    "Thakurgaon",
    "Thakurgaon tourism",
    "Thakurgaon guide",
    "Thakurgaon Bangladesh",
    "places in Thakurgaon",
    "Thakurgaon businesses",
    "Thakurgaon restaurants",
  ],
  openGraph: {
    title: "THAKUR360 — Discover Thakurgaon Like Never Before",
    description:
      "Explore Thakurgaon, Bangladesh — destinations, businesses, food, services, and events in one premium guide.",
    url: "https://thakur360.com",
    siteName: "THAKUR360",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "THAKUR360 — Discover Thakurgaon Like Never Before",
    description:
      "Your premium digital guide to Thakurgaon, Bangladesh.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
