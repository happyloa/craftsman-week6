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
      { url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48" },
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
