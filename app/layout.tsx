import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CSC Catering Services | Event & Corporate Catering",
  description:
    "CSC Catering Services offers premium event catering, corporate catering, bulk food orders, and customized menus with fresh, hygienic, and delicious food.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
