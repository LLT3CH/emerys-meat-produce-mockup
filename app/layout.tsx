import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const sans = DM_Sans({ variable: "--font-sans", subsets: ["latin"] });
const display = Fraunces({ variable: "--font-display", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const incoming = await headers();
  const host = incoming.get("x-forwarded-host") ?? incoming.get("host") ?? "www.emerysmeatandproduce.com";
  const protocol = incoming.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const base = new URL(`${protocol}://${host}`);

  return {
    metadataBase: base,
    title: "Emery’s Meat & Produce | Local Maine Butcher",
    description: "Local grass-fed beef, free-range chicken, produce-fed pork, fresh Maine seafood, produce, and farm goods in Gardiner, Maine.",
    icons: { icon: "/emerys-logo.png", shortcut: "/emerys-logo.png" },
    openGraph: {
      title: "This Isn’t Grocery Store Meat.",
      description: "Fresh, local food from Emery’s Meat & Produce in Gardiner, Maine.",
      type: "website",
      images: [{ url: new URL("/og.png", base).toString(), width: 1536, height: 1024, alt: "Emery’s Meat & Produce — This Isn’t Grocery Store Meat." }],
    },
    twitter: {
      card: "summary_large_image",
      title: "This Isn’t Grocery Store Meat.",
      description: "Fresh, local food from Emery’s Meat & Produce in Gardiner, Maine.",
      images: [new URL("/og.png", base).toString()],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${display.variable}`}>{children}</body>
    </html>
  );
}
