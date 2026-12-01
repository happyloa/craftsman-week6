import type { Metadata } from "next";
import { Brand, ButtonLink } from "../../ui";

export const metadata: Metadata = { title: "Well Done!" };

export default function CompletePage() {
  return (
    <main className="complete-page">
      <div className="complete-photo" />
      <div className="site-container complete-inner">
        <Brand />
        <div className="complete-copy">
          <h1>Well Done!</h1>
          <p>
            Your order has been received. We’ll email you an order confirmation
            with details.
          </p>
        </div>
        <ButtonLink href="/products" className="complete-button">
          Continue shopping
        </ButtonLink>
      </div>
    </main>
  );
}
