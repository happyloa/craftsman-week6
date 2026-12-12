import { Footer } from "../footer";
import type { Metadata } from "next";
import { findCategory } from "../catalog";
import { Header } from "../header";
import { Catalog } from "../storefront";

export const metadata: Metadata = { title: "Product" };

export default async function ProductPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; page?: string }>;
}) {
  const query = await searchParams;
  const category = findCategory(query.category ?? null);
  const page =
    category === "All" && (query.page === "2" || query.page === "3")
      ? Number(query.page)
      : 1;
  return (
    <>
      <Header product />
      <main>
        <Catalog category={category} page={page} />
      </main>
      <Footer />
    </>
  );
}
