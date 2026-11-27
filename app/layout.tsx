import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Raleway, self-hosted so the first paint never waits on a font CDN.
const raleway = localFont({
  src: "./fonts/raleway-latin.woff2",
  weight: "200 900",
  style: "normal",
  variable: "--font-raleway",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: "(dot)Logix | A Design Company",
  description:
    "Manila-based website design, digital marketing and social media studio. Strategy, design and engineering for brands that need the pieces to fit.",
  icons: { icon: "/logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#04081f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={raleway.variable}>
      <body>{children}</body>
    </html>
  );
}
