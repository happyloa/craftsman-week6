"use client";
import Link from "next/link";
import { useState } from "react";
import { money, products } from "../catalog";
import { cartTotals, type Cart } from "../cart-model";
import { Totals } from "../cart-panel";
import { useShop, type Shipping } from "../shop";
import { PolicyLinks } from "../store-interactions";
import { Brand, ButtonLink, Icon } from "../ui";
import { InformationForm } from "./information-form";
import { PaymentForm } from "./payment-form";
const sampleShipping: Shipping = {
  name: "Joanne Lin",
  email: "Joanne@mail.com",
  phone: "+886 912-345-678",
  country: "Taiwan",
  city: "Kaohsiung City 806",
  address: "3F., No. 2, Ln. 1, Hello 2nd Rd., Woohoo Dist.",
};

export function Checkout({
  step,
  demo,
  expandSummary,
  expandDetails,
}: {
  step: "information" | "payment";
  demo: boolean;
  expandSummary: boolean;
  expandDetails: boolean;
}) {
  const { items, sampleItems, shipping } = useShop();
  const payment = step === "payment";
  const query = demo ? "?demo=1" : "";
  const order = demo ? sampleItems : items;
  return (
    <main className="mx-auto w-[min(100%-30px,920px)]">
      <h1 className="sr-only">{payment ? "Payment" : "Contact information"}</h1>
      <header className="flex h-[61px] items-center md:h-[77px]">
        <Brand />
      </header>
      <div className="md:grid md:grid-cols-[minmax(0,540fr)_minmax(0,350fr)] md:items-start md:gap-x-[30px]">
        <OrderSummary items={order} initiallyOpen={expandSummary} />
        <div className="col-start-1 row-start-1">
          <nav
            className="mb-[19px] text-muted md:mb-[27px] [&_strong]:text-ink [&_a:hover]:underline"
            aria-label="Checkout progress"
          >
            <Link
              href={"/cart" + query}
              className="text-brand underline-offset-2 focus-visible:underline contrast-more:underline"
            >
              Cart
            </Link>
            <span aria-hidden="true"> &gt; </span>
            {payment ? (
              <Link href={"/checkout/information" + query}>Information</Link>
            ) : (
              <strong aria-current="step">Information</strong>
            )}
            <span aria-hidden="true"> &gt; </span>
            {payment ? (
              <strong aria-current="step">Payment</strong>
            ) : (
              <span>Payment</span>
            )}
          </nav>
          {!cartTotals(order).count ? (
            <EmptyCheckout />
          ) : payment ? (
            <PaymentForm
              shipping={shipping ?? (demo ? sampleShipping : null)}
              query={query}
              initiallyExpanded={expandDetails}
            />
          ) : (
            <InformationForm shipping={shipping} query={query} />
          )}
          <PolicyLinks className="mt-4 flex-col gap-4 border-t border-subtle pt-4 pb-[15px] text-muted md:mt-8 md:flex-row md:gap-6 md:pt-2 md:pb-4" />
        </div>
      </div>
    </main>
  );
}

function OrderSummary({
  items,
  initiallyOpen,
}: {
  items: Cart;
  initiallyOpen: boolean;
}) {
  const [open, setOpen] = useState(initiallyOpen);
  const { entries, total } = cartTotals(items);
  return (
    <aside
      className="col-start-2 row-start-1 rounded-control bg-surface max-md:mb-6 md:mt-[51px]"
      aria-label="Order summary"
    >
      <button
        className="grid min-h-14 w-full grid-cols-[1fr_auto_24px] items-center gap-2 px-4 text-left md:hidden [&_svg]:text-brand"
        aria-expanded={open}
        aria-controls="order-summary-content"
        onClick={() => setOpen(!open)}
      >
        <span>Order Summary</span>
        <strong className={open ? "invisible" : ""}>{money(total)}</strong>
        <Icon name="down" className={open ? "rotate-180" : ""} />
      </button>
      <div
        id="order-summary-content"
        className={`p-4 pb-1.5 md:p-5 wide-order:p-8 wide-order:pb-[31px] ${open ? "" : "max-md:hidden"}`}
      >
        <ul className="grid gap-4 border-b border-subtle pb-4 md:mb-2">
          {entries.map(([id, quantity]) => (
            <li
              className="grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-3 md:gap-2 wide-order:gap-4"
              key={id}
            >
              <img
                className="size-12 object-cover"
                src={"/images/" + products[id].image}
                alt=""
              />
              <strong>
                {products[id].name} ×{quantity}
              </strong>
              <span className="whitespace-nowrap">
                {money(products[id].price * quantity)}
              </span>
            </li>
          ))}
        </ul>
        <Totals summary items={items} />
      </div>
    </aside>
  );
}

function EmptyCheckout() {
  return (
    <div className="grid justify-items-start gap-4">
      <p>Your cart is empty.</p>
      <ButtonLink href="/products">Continue shopping</ButtonLink>
    </div>
  );
}
