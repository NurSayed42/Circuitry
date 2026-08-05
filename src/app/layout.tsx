import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CursorProvider } from "@/components/CursorContext";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Circuitry Labs | Product Engineering Company for Custom Software & AI Solutions",
  description:
    "Circuitry Labs is a product engineering company that designs, builds, and maintains custom software, AI solutions, and mobile applications for startups, growing businesses, and software partners worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="antialiased">
        <CursorProvider>
          <SmoothScroll />
          <CustomCursor />
          <Header />
          <main>{children}</main>
          <Footer />
        </CursorProvider>
      </body>
    </html>
  );
}
