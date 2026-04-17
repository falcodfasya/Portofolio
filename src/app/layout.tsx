import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Porto Falco | Fullstack Developer",
  description: "Modern fullstack developer portfolio showcasing backend architecture and clean UI/UX.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-dark-base text-white">
        <Providers>
          <Navbar />
          <div className="flex-1 flex flex-col pt-16">
            {children}
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
