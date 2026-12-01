import type { Metadata } from "next";
import "@fontsource-variable/roboto";
import "@fontsource-variable/raleway/wght-italic.css";
import "./globals.css";
import { ScrollAnimations } from "./scroll-animations";
import { ShopProvider } from "./shop";

export const metadata: Metadata = {
  title: { default: "CRAFTsMAN", template: "%s | CRAFTsMAN" },
  description: "Discover contemporary ceramics and the best crafts in Taiwan.",
  icons: {
    icon: [
      { url: "/icons/craftsman-16.png", type: "image/png", sizes: "16x16" },
      { url: "/icons/craftsman-32.png", type: "image/png", sizes: "32x32" },
      { url: "/icons/craftsman-48.png", type: "image/png", sizes: "48x48" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ScrollAnimations />
        <ShopProvider>{children}</ShopProvider>
      </body>
    </html>
  );
}
