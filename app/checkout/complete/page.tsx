import type { Metadata } from "next";
import { Brand, ButtonLink } from "../../ui";

export const metadata: Metadata = { title: "Well Done!" };

export default function CompletePage() {
  return (
    <main className="relative flex min-h-[640px] md:block md:min-h-[800px]">
      <div className="absolute inset-0 bg-[url('/images/done.jpg')] bg-cover bg-center max-md:after:absolute max-md:after:inset-0 max-md:after:bg-black/[.375] md:left-[calc(50%+15px)]" />
      <div className="site-container relative max-md:pb-[120px] max-md:text-center max-md:text-white pt-[257px] md:pt-[268px]">
        <Brand className="absolute top-4 left-0 md:top-6" />
        <div className="max-w-[445px] max-md:mx-auto md:w-[42%]">
          <h1 className="text-display md:max-lg:text-[42px]">Well Done!</h1>
          <p className="mt-6 text-muted-inverse md:text-product md:text-muted">
            Your demo order is complete. Payments on this site are simulated.
          </p>
        </div>
        <ButtonLink
          href="/products"
          className="max-md:absolute max-md:inset-x-0 max-md:bottom-6 max-md:w-full md:mt-12 md:min-w-[255px]"
        >
          Continue shopping
        </ButtonLink>
      </div>
    </main>
  );
}
