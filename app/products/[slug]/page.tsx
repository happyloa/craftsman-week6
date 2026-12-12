import { Footer } from "../../footer";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { productIds, products, type ProductId } from "../../catalog";
import { Header } from "../../header";
import { ProductDetail } from "../../storefront";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: products[slug as ProductId]?.name ?? "Product" };
}

export default async function DetailPage({ params }: Props) {
  const { slug } = await params;
  if (!productIds.includes(slug as ProductId)) notFound();
  return (
    <>
      <Header />
      <main>
        <ProductDetail id={slug as ProductId} />
      </main>
      <Footer />
    </>
  );
}
