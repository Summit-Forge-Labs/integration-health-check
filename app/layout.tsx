import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Automation Stack Health Check | Summit Forge Labs",
  description:
    "Enter the tools in your automation stack and get an instant professional health report — fragility score, key risks, and a concrete migration path.",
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
