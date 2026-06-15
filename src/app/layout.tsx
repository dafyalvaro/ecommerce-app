import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SessionProvider from "@/components/SessionProvider";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TokoKita - Belanja Online Mudah",
  description: "Platform belanja online terpercaya dengan harga terbaik",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-gray-50">
        <SessionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="bg-white border-t mt-auto py-6 text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} TokoKita. All rights reserved.
          </footer>
        </SessionProvider>
      </body>
    </html>
  );
}
