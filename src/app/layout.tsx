import type { Metadata } from "next";
import { Manrope, Oswald } from "next/font/google";
import "./globals.css";
import { RouteLoader } from "@/components/route-loader";

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const display = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

export const metadata: Metadata = {
  title: "IRONFORGE | Forge Your Strongest Self",
  description:
    "A strength floor with coaching, a real exercise library, and membership that respects the work.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="font-sans antialiased">
        <RouteLoader />
        {children}
      </body>
    </html>
  );
}
