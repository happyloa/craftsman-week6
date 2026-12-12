import type { Metadata } from "next";
import { CartPreview } from "../shop";
import { Header } from "../header";
import { ProductDetail } from "../storefront";

export const metadata: Metadata = { title: "Cart List" };

export default async function CartPage({
  searchParams,
}: {
  searchParams: Promise<{ demo?: string }>;
}) {
  const { demo } = await searchParams;
  return (
    <>
      <div className="fixed inset-0 overflow-hidden" inert>
        <Header />
        <main>
          <ProductDetail id="tatami-cup" related={false} />
        </main>
      </div>
      <CartPreview demo={demo === "1"} />
    </>
  );
}
