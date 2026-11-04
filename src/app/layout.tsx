import type { Metadata, Viewport } from "next";
import { Urbanist, DM_Sans } from "next/font/google";
import Providers from "@/components/layout/Providers";
import "./globals.css";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  themeColor: "#020309",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: "Saravanakumar V \u2014 Portfolio",
  description:
    "Computer Science & Design Undergraduate specializing in Systems, Edge AI & Embedded Development. Top 800 finalist at the Meta \u00d7 PyTorch \u00d7 Hugging Face OpenEnv Hackathon.",
  keywords: [
    "Systems Programming",
    "Edge AI",
    "Embedded Development",
    "Local LLMs",
    "ARCore",
    "Android Development",
  ],
  authors: [{ name: "Saravanakumar V" }],
  openGraph: {
    title: "Saravanakumar V \u2014 Systems, Edge AI & Embedded Developer",
    description:
      "Building the future of local AI, systems programming, and hardware-software integration",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${urbanist.variable} ${dmSans.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
