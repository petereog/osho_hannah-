import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Osho Illerioluwa Hannah | Customer Service & Administrative Support",
  description:
    "Portfolio of Osho Illerioluwa Hannah, a customer service and administrative support professional based in Akure, Nigeria.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
