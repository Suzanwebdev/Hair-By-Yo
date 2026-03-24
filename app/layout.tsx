import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { BookingProvider } from "@/contexts/BookingContext";
import { BookingModal } from "@/components/BookingModal/BookingModal";
import { FloatingSocial } from "@/components/FloatingSocial/FloatingSocial";
import { Footer } from "@/components/Footer/Footer";
import { Navbar } from "@/components/Navbar/Navbar";
import { ScrollToTop } from "@/components/ScrollToTop/ScrollToTop";
import { metadataBase, siteName, siteTagline } from "@/lib/site";
import "./globals.css";
import layoutStyles from "./layout.module.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteTagline,
  openGraph: {
    type: "website",
    title: siteName,
    description: siteTagline,
    url: metadataBase,
    siteName,
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteTagline,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className={layoutStyles.body}>
        <BookingProvider>
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <Navbar />
          <main id="main-content" className={layoutStyles.main}>
            {children}
          </main>
          <Footer />
          <ScrollToTop />
          <FloatingSocial />
          <BookingModal />
        </BookingProvider>
      </body>
    </html>
  );
}
