import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Hudson Valley Dentist 4U | Kingston & Port Ewen",
  description: "Cosmetic, family and implant dentistry. Expert dental care in Kingston, NY. Dr. Leslie Cohen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans bg-background text-text antialiased`}>
        {children}
      </body>
    </html>
  );
}
