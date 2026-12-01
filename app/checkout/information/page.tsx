import type { Metadata } from "next";
import { Checkout } from "../checkout";

export const metadata: Metadata = { title: "Checkout – Information" };

export default async function InformationPage({
  searchParams,
}: {
  searchParams: Promise<{ demo?: string; summary?: string }>;
}) {
  const query = await searchParams;
  return (
    <Checkout
      step="information"
      demo={query.demo === "1"}
      expandSummary={query.summary === "expanded"}
      expandDetails={false}
    />
  );
}
