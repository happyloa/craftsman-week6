"use client";
import { useState, type FormEvent } from "react";
import { Modal } from "./modal";
import { Icon } from "./ui";
const dialogStyle =
  "m-auto max-w-[min(500px,100%-32px)] rounded-control border-0 bg-white text-ink backdrop:bg-ink/30";

const policies = {
  "Purchase Policy":
    "This storefront is a layout exercise. Cart changes and checkout are available for demonstration. No order is placed or shipped.",
  "Privacy Policy":
    "The demo saves your cart in your browser. Checkout contact information stays in memory until you leave or complete the demo. No payment information is saved or transmitted.",
  "Terms & Conditions":
    "The prices, inventory and checkout are for demonstration. All images and the storefront design are provided as learning materials for HexSchool Week 6.",
};

export function PolicyLinks({ className = "" }: { className?: string }) {
  const [policy, setPolicy] = useState<keyof typeof policies | null>(null);
  return (
    <>
      <ul
        aria-label="Store policies"
        className={`flex text-sm/4 [&_button:hover]:underline ${className}`}
      >
        {(Object.keys(policies) as (keyof typeof policies)[]).map((name) => (
          <li key={name}>
            <button type="button" onClick={() => setPolicy(name)}>
              {name}
            </button>
          </li>
        ))}
      </ul>
      <Modal
        className={dialogStyle}
        label={policy ?? "Store policies"}
        open={policy !== null}
        onClose={() => setPolicy(null)}
      >
        {policy && (
          <div className="relative p-8">
            <button
              className="icon-button absolute top-4 right-4"
              aria-label="Close policy"
              onClick={() => setPolicy(null)}
            >
              <Icon name="close" />
            </button>
            <h2 className="mb-3 text-product">{policy}</h2>
            <p>{policies[policy]}</p>
          </div>
        )}
      </Modal>
    </>
  );
}

export function StoryButton({ title, text }: { title: string; text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="text-brand hover:underline align-top font-bold leading-[19px]"
        onClick={() => setOpen(true)}
      >
        Learn More
      </button>
      <Modal
        className={dialogStyle}
        label={title}
        open={open}
        onClose={() => setOpen(false)}
      >
        <div className="relative p-8">
          <button
            className="icon-button absolute top-4 right-4"
            aria-label="Close story"
            onClick={() => setOpen(false)}
          >
            <Icon name="close" />
          </button>
          <h2 className="mb-3 text-product">{title}</h2>
          <p>{text}</p>
        </div>
      </Modal>
    </>
  );
}

export function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false);
  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubscribed(true);
    event.currentTarget.reset();
  }
  return (
    <form
      className="relative mt-6 flex w-full max-w-[445px] md:mt-12"
      onSubmit={subscribe}
    >
      <input
        className="min-w-0 flex-auto rounded-l-control border border-white/38 px-[15px] placeholder:text-muted-inverse"
        type="email"
        aria-label="Your email address"
        autoComplete="email"
        placeholder="Your email address"
        required
      />
      <button
        className="button flex-none basis-[121px] rounded-l-none md:basis-40"
        type="submit"
      >
        Subscribe
      </button>
      <span className="absolute top-full left-0 text-[14px]" role="status">
        {subscribed ? "Thanks for subscribing to the demo." : ""}
      </span>
    </form>
  );
}
