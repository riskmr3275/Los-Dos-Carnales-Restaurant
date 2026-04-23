import type { Metadata } from "next";
import { Playfair_Display, Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const inter = Inter({ subsets: ["latin"] });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", weight: ["400","600","700","800","900"] });

export const metadata: Metadata = {
  title: "Los Dos Carnales Restaurant | Authentic Mexican Food in Oakhurst, CA",
  description:
    "Experience authentic Mexican flavors at Los Dos Carnales Restaurant in Oakhurst, California. Famous for steak tacos, enchiladas, burritos, salsa bar, and large portions. Dine-in & takeaway.",
  keywords:
    "Los Dos Carnales, Mexican restaurant Oakhurst, steak tacos, burritos, enchiladas, fajitas, salsa bar, Mexican food Oakhurst CA, CA-41 restaurant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body 
        className={`${inter.className} ${playfair.variable} ${montserrat.variable}`}
        style={{ backgroundColor: "#1A0A00" }}
      >
        <div className="flex w-full min-h-screen justify-center bg-[#1A0A00]">
          <div 
            className="w-full bg-[#FFF8F0] shadow-2xl relative lg:my-6 flex flex-col min-h-screen overflow-hidden" 
            style={{ maxWidth: "1280px" }}
          >
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
