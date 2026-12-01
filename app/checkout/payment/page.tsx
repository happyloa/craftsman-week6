import type { Metadata } from "next";
import { Checkout } from "../checkout";

export const metadata: Metadata = { title: "Checkout – Payment" };

export default async function PaymentPage({
  searchParams,
}: {
  searchParams: Promise<{ demo?: string; summary?: string; details?: string }>;
}) {
  const query = await searchParams;
  return (
    <Checkout
      step="payment"
      demo={query.demo === "1"}
      expandSummary={query.summary === "expanded"}
      expandDetails={query.details === "expanded"}
    />
  );
}
