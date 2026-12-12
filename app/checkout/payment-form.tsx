"use client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { useShop, type Shipping } from "../shop";
import { Icon, ButtonLink } from "../ui";
import { CheckoutActions } from "./actions";

function Disclosure({
  id,
  title,
  short,
  shortMobile,
  initiallyOpen,
  children,
}: {
  id: string;
  title: string;
  short: string;
  shortMobile?: string;
  initiallyOpen: boolean;
  children: ReactNode;
}) {
  const [expanded, setExpanded] = useState(initiallyOpen);
  return (
    <div className="not-first:border-t not-first:border-subtle">
      <button
        type="button"
        className="group grid min-h-[54.5px] w-full grid-cols-[58px_minmax(0,168px)_1fr] items-center gap-4 px-[15px] text-left aria-expanded:grid-cols-[1fr_auto] md:grid-cols-[63px_minmax(0,356px)_1fr] [&_svg]:justify-self-end [&_svg]:text-brand"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded(!expanded)}
      >
        <span>{title}</span>
        <span
          className={`truncate text-sm/[21px] text-muted group-aria-expanded:hidden ${shortMobile ? "max-md:hidden" : ""}`}
        >
          {short}
        </span>
        {shortMobile && (
          <span className="truncate text-sm/[21px] text-muted group-aria-expanded:hidden md:hidden">
            {shortMobile}
          </span>
        )}
        <Icon name="down" className={expanded ? "rotate-180" : ""} />
      </button>
      <div
        id={id}
        className="px-[15px] pb-3.5 text-sm/[21px] text-muted max-md:[&_p]:max-w-56"
        hidden={!expanded}
      >
        {children}
      </div>
    </div>
  );
}

export function PaymentForm({
  shipping,
  query,
  initiallyExpanded,
}: {
  shipping: Shipping | null;
  query: string;
  initiallyExpanded: boolean;
}) {
  const { clearCart, setShipping } = useShop();
  const router = useRouter();
  const back = "/checkout/information" + query;
  if (!shipping)
    return (
      <div className="grid justify-items-start gap-4">
        <p>Add your contact and shipping information to continue.</p>
        <ButtonLink href={back}>Return to information</ButtonLink>
      </div>
    );
  const fullAddress = [shipping.address, shipping.city, shipping.country].join(
    ", ",
  );

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    clearCart(Boolean(query));
    setShipping(null);
    router.push("/checkout/complete");
  }

  return (
    <form onSubmit={submit}>
      <section aria-labelledby="payment-info-heading">
        <h2
          className="mb-2 text-xl/6 font-normal text-black"
          id="payment-info-heading"
        >
          Information
        </h2>
        <div className="rounded-control border border-subtle">
          <Disclosure
            id="contact-details"
            title="Contact"
            short={[shipping.name, shipping.email, shipping.phone].join(" / ")}
            shortMobile={shipping.email}
            initiallyOpen={initiallyExpanded}
          >
            <p>
              {shipping.name}
              <br />
              {shipping.email}
              <br />
              {shipping.phone}
            </p>
          </Disclosure>
          <Disclosure
            id="shipping-details"
            title="Ship to"
            short={fullAddress}
            initiallyOpen={initiallyExpanded}
          >
            <p>{fullAddress}</p>
          </Disclosure>
        </div>
      </section>
      <fieldset className="mt-[23px] min-w-0 md:mt-8">
        <legend className="mb-2 text-xl/6 font-normal text-black">
          Credit Card
        </legend>
        <p id="demo-card-note" className="sr-only">
          Demo only. Use a fictional card number. No payment will be processed.
        </p>
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
          <input
            className="field col-span-full"
            aria-label="Card number"
            placeholder="Card number"
            aria-describedby="demo-card-note"
            inputMode="numeric"
            autoComplete="off"
            pattern="[0-9 ]{13,23}"
            required
          />
          <input
            className="field col-span-full"
            aria-label="Name on card"
            placeholder="Name on card"
            autoComplete="off"
            required
          />
          <input
            className="field"
            aria-label="Expiration date (MM / YY)"
            placeholder="Expiration date (MM / YY)"
            autoComplete="off"
            inputMode="numeric"
            pattern="(0[1-9]|1[0-2]) */ *[0-9]{2}"
            required
          />
          <input
            className="field"
            aria-label="Security code"
            placeholder="Security code"
            type="password"
            autoComplete="off"
            inputMode="numeric"
            pattern="[0-9]{3,4}"
            required
          />
        </div>
      </fieldset>
      <CheckoutActions
        back={back}
        backText="Return to information"
        submitText="Pay now"
      />
    </form>
  );
}
