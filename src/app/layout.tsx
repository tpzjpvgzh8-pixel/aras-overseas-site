import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "ARAS | Japanese Tableware · Made in Kaga, Japan",
  description:
    "ARAS is an award-winning Japanese tableware brand crafted in Kaga, Ishikawa. Shatter-resistant, dishwasher-safe resin tableware that carries the beauty of Japan.",
  keywords: [
    "Japanese tableware",
    "ARAS Japan",
    "resin tableware",
    "Kaga Japan",
    "Japanese design",
    "made in Japan",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${cormorant.variable} font-sans`}>
        <Header />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
