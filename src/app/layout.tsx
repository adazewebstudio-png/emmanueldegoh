import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Emmanuel Degoh | Real Estate Broker in Ho, Ghana",
  description: "Emmanuel Degoh is a professional Real Estate Broker in Ho, Volta Region, Ghana with over 9 years of experience and 900+ satisfied clients.",
  keywords: ["Real Estate", "Ho", "Volta Region", "Ghana", "Property Broker", "Emmanuel Degoh", "Rent", "Lease", "Land Acquisition"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable}`}>
        {children}
      </body>
    </html>
  );
}
