import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Integration Health Check | Summit Forge Labs",
  description:
    "Free AI tool — analyze your automation stack, get a health report and migration blueprint.",
  icons: { icon: "/sfl-cog.png" },
  openGraph: {
    title: "Is Your Automation Stack a House of Cards?",
    description:
      "Free AI-powered audit tool from Summit Forge Labs. Get your fragility score instantly.",
    siteName: "Summit Forge Labs",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-zinc-950 text-zinc-200 antialiased`}>
        {children}
      </body>
    </html>
  );
}
