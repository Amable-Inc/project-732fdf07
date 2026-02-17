import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BookHaven - Discover Your Next Great Read | Online Bookstore",
  description: "Browse thousands of books across all genres. From bestsellers to classics, find your perfect read at BookHaven. Free shipping on orders over $30.",
  keywords: "books, online bookstore, buy books, bestsellers, fiction, non-fiction, ebooks",
  openGraph: {
    title: "BookHaven - Discover Your Next Great Read",
    description: "Browse thousands of books across all genres at BookHaven",
    type: "website",
  },
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://bookhaven.com" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
