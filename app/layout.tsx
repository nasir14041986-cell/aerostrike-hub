import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AeroStrike Hub | Military Aviation & Defense Media",
  description: "Military aviation, defense news, photography and video curated from DVIDS.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
