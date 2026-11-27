import type { Metadata, Viewport } from "next";
import { Raleway } from "next/font/google";
import "./styles/base.css";
import "./styles/hero.css";
import "./styles/work.css";
import "./styles/capabilities.css";
import "./styles/contact-footer.css";
import "./styles/proposal-modal.css";
import "./styles/small-screens.css";

// Raleway, self-hosted by the build so the first paint never waits on a font CDN.
const raleway = Raleway({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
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
