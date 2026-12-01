import type { Metadata } from "next";
import "@fontsource-variable/roboto";
import "@fontsource-variable/raleway/wght-italic.css";
import "./globals.css";
import { ShopProvider } from "./shop";

export const metadata: Metadata = {
  title: { default: "CRAFTsMAN", template: "%s | CRAFTsMAN" },
  description: "Discover contemporary ceramics and the best crafts in Taiwan.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ShopProvider>{children}</ShopProvider>
      </body>
    </html>
  );
}
