"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { money, products } from "../catalog";
import {
  cartTotals,
  EmptyCheckout,
  PolicyLinks,
  Totals,
  useShop,
  type Cart,
  type Shipping,
} from "../shop";
import { Brand, ButtonLink, Icon } from "../ui";

const sampleShipping: Shipping = {
  name: "Joanne Lin",
  email: "Joanne@mail.com",
  phone: "+886 912-345-678",
  country: "Taiwan",
  city: "Kaohsiung City 806",
  address: "3F., No. 2, Ln. 1, Hello 2nd Rd., Woohoo Dist.",
};

const countries: Record<string, string[]> = {
  Taiwan: [
    "Taipei City",
    "New Taipei City",
    "Taoyuan City",
    "Taichung City",
    "Tainan City",
    "Kaohsiung City",
    "Hsinchu City",
    "Keelung City",
    "Chiayi City",
    "Other",
  ],
  Japan: ["Tokyo", "Osaka", "Kyoto", "Other"],
  "United States": ["Los Angeles", "New York", "San Francisco", "Other"],
  Other: ["Other"],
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
    <main className="checkout-container">
      <header className="checkout-header">
        <Brand />
      </header>
      <div className="checkout-grid">
        <OrderSummary items={order} initiallyOpen={expandSummary} />
        <div className="checkout-content">
          <nav className="checkout-steps" aria-label="Checkout progress">
            <Link href={"/cart" + query} className="text-link">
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
          <PolicyLinks className="checkout-policies" />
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
    <aside className="order-summary" aria-label="Order summary">
      <button
        className="summary-toggle"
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
        className={"summary-content" + (open ? " summary-content--open" : "")}
      >
        <ul className="summary-items">
          {entries.map(([id, quantity]) => (
            <li key={id}>
              <img src={"/images/" + products[id].image} alt="" />
              <strong>
                {products[id].name} ×{quantity}
              </strong>
              <span>{money(products[id].price * quantity)}</span>
            </li>
          ))}
        </ul>
        <Totals items={items} />
      </div>
    </aside>
  );
}

function InformationForm({
  shipping,
  query,
}: {
  shipping: Shipping | null;
  query: string;
}) {
  const { setShipping } = useShop();
  const router = useRouter();
  const [country, setCountry] = useState(shipping?.country ?? "");
  const [city, setCity] = useState(shipping?.city ?? "");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setShipping({
      name: String(fields.get("name")).trim(),
      email: String(fields.get("email")).trim(),
      phone: String(fields.get("phone")).trim(),
      country,
      city,
      address: String(fields.get("address")).trim(),
    });
    router.push("/checkout/payment" + query);
  }

  return (
    <form onSubmit={submit}>
      <fieldset className="contact-fields">
        <legend>Contact information</legend>
        <input
          className="field"
          type="email"
          name="email"
          aria-label="Email"
          placeholder="Email"
          autoComplete="email"
          defaultValue={shipping?.email}
          required
        />
        <label className="check-field">
          <input type="checkbox" defaultChecked />
          <span>Keep me up to date on news and special offers</span>
        </label>
      </fieldset>
      <fieldset className="shipping-fields">
        <legend>Shipping address</legend>
        <div className="field-grid">
          <input
            className="field"
            name="name"
            aria-label="Name"
            placeholder="Name"
            autoComplete="shipping name"
            defaultValue={shipping?.name}
            required
          />
          <input
            className="field"
            type="tel"
            name="phone"
            aria-label="Phone"
            placeholder="Phone"
            autoComplete="shipping tel"
            defaultValue={shipping?.phone}
            required
          />
          <label className="select-field">
            <span className="sr-only">Country/Region</span>
            <select
              className="field"
              autoComplete="shipping country-name"
              required
              value={country}
              onChange={(event) => {
                setCountry(event.target.value);
                setCity("");
              }}
            >
              <option value="">Country/Region</option>
              {Object.keys(countries).map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
            <Icon name="dropdown" />
          </label>
          <label className="select-field">
            <span className="sr-only">City</span>
            <select
              className="field"
              autoComplete="shipping address-level2"
              required
              value={city}
              onChange={(event) => setCity(event.target.value)}
            >
              <option value="">City</option>
              {(countries[country] ?? []).map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
            <Icon name="dropdown" />
          </label>
          <input
            className="field field-wide"
            name="address"
            aria-label="Address"
            placeholder="Address"
            autoComplete="shipping street-address"
            defaultValue={shipping?.address}
            required
          />
        </div>
      </fieldset>
      <CheckoutActions
        back={"/cart" + query}
        backText="Return to cart"
        submitText="Continue to payment"
      />
    </form>
  );
}

function CheckoutActions({
  back,
  backText,
  submitText,
}: {
  back: string;
  backText: string;
  submitText: string;
}) {
  return (
    <div className="checkout-actions">
      <Link href={back} className="text-link">
        <Icon name="left" />
        {backText}
      </Link>
      <button className="button" type="submit">
        {submitText}
      </button>
    </div>
  );
}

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
    <div
      className={
        "payment-disclosure" + (expanded ? " payment-disclosure--open" : "")
      }
    >
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded(!expanded)}
      >
        <span>{title}</span>
        <span
          className={
            shortMobile ? "disclosure-short desktop-only" : "disclosure-short"
          }
        >
          {short}
        </span>
        {shortMobile && (
          <span className="disclosure-short mobile-only">{shortMobile}</span>
        )}
        <Icon name="down" className={expanded ? "rotate-180" : ""} />
      </button>
      <div id={id} className="disclosure-details" hidden={!expanded}>
        {children}
      </div>
    </div>
  );
}

function PaymentForm({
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
      <div className="empty-checkout">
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
      <section
        className="payment-details"
        aria-labelledby="payment-info-heading"
      >
        <h1 id="payment-info-heading">Information</h1>
        <div className="payment-disclosures">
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
      <fieldset>
        <legend>Credit Card</legend>
        <p id="demo-card-note" className="sr-only">
          Demo only. Use a fictional card number. No payment will be processed.
        </p>
        <div className="field-grid">
          <input
            className="field field-wide"
            aria-label="Card number"
            placeholder="Card number"
            aria-describedby="demo-card-note"
            inputMode="numeric"
            autoComplete="off"
            pattern="[0-9 ]{13,23}"
            required
          />
          <input
            className="field field-wide"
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
