import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Used Engines & Transmissions | Auto King USA", description: "Find a quality used engine or transmission for your vehicle with Auto King USA." };
export default function RootLayout({ children }: LayoutProps<"/">) { return <html lang="en"><body>{children}</body></html>; }
