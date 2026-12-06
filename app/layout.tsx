import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SparklePro | Premium Home & Commercial Cleaning",
  description: "A brighter, healthier space starts here. Book trusted home and commercial cleaning with SparklePro.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}