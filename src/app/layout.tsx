import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Code2Mind — Transform Code into Understanding", description: "A personal workspace for learning data structures and algorithms." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
