"use client";
import Link from "next/link";
import { money, products, type ProductId, type Product } from "./catalog";
import { cartTotals, type Cart } from "./cart-model";
import { Icon, Price } from "./ui";
export function Quantity({
  value,
  onChange,
  label = "Quantity",
  className = "",
}: {
  value: number;
  onChange: (quantity: number) => void;
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-2.5 ${className}`}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        className="icon-button"
        aria-label={`Decrease ${label.toLowerCase()}`}
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <Icon name="minus" />
      </button>
      <output aria-live="polite">{value}</output>
      <button
        type="button"
        className="icon-button"
        aria-label={`Increase ${label.toLowerCase()}`}
        disabled={value >= 99}
        onClick={() => onChange(value + 1)}
      >
        <Icon name="plus" />
      </button>
    </div>
  );
}

export function Totals({
  items,
  summary = false,
}: {
  items: Cart;
  summary?: boolean;
}) {
  const { subtotal, shipping, total } = cartTotals(items);
  return (
    <dl className={summary ? undefined : "text-muted"}>
      <div className="flex justify-between gap-4 leading-[35px]">
        <dt>Subtotal</dt>
        <dd>{money(subtotal)}</dd>
      </div>
      <div className="flex justify-between gap-4 leading-[35px]">
        <dt>Shipping</dt>
        <dd>{money(shipping)}</dd>
      </div>
      <div
        className={`flex justify-between gap-4 text-product font-bold text-ink ${summary ? "mt-2 border-t border-subtle pt-2" : "mt-2"}`}
      >
        <dt>Total</dt>
        <dd>{money(total)}</dd>
      </div>
    </dl>
  );
}

export function CartPanel({
  items,
  setQuantity,
  onClose,
  demo,
}: {
  items: Cart;
  setQuantity: (id: ProductId, quantity: number) => void;
  onClose?: () => void;
  demo?: boolean;
}) {
  const { entries, count } = cartTotals(items);
  const closeButton = "icon-button max-md:mt-0.5 md:size-12 md:[&_svg]:size-9";
  return (
    <section
      className={`flex min-h-full flex-col px-[15px] py-4 md:p-12 ${onClose ? "" : "absolute inset-y-0 right-0 z-3 w-full overflow-auto bg-white [scrollbar-width:thin] [scrollbar-color:var(--scrollbar-thumb)_transparent] md:w-[540px]"}`}
    >
      <div className="mb-4 flex items-start justify-between gap-2 md:mb-[27px]">
        <h2 className="text-2xl/7 md:text-display">
          Cart List{" "}
          <sup className="static align-super text-[0.55em] leading-[0] text-brand">
            {count}
          </sup>
        </h2>
        {onClose ? (
          <button
            className={closeButton}
            aria-label="Close cart"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        ) : (
          <Link
            className={closeButton}
            href="/products/tatami-cup"
            aria-label="Close cart"
          >
            <Icon name="close" />
          </Link>
        )}
      </div>
      {entries.length ? (
        <>
          <ul className="grid gap-2">
            {entries.map(([id, quantity]) => {
              const product: Product = products[id];
              return (
                <li key={id} className="flex min-w-0 bg-surface">
                  <Link
                    className="shrink-0"
                    href={`/products/${id}`}
                    onClick={onClose}
                  >
                    <img
                      className="size-24 object-cover md:size-28"
                      src={`/images/${product.image}`}
                      alt={product.name}
                    />
                  </Link>
                  <div className="relative flex min-w-0 flex-1 flex-col px-2 pt-1 pb-2 md:px-4 md:py-3">
                    <Link
                      className="w-max max-w-[calc(100%-26px)] font-bold"
                      href={`/products/${id}`}
                      onClick={onClose}
                    >
                      {product.name}
                    </Link>
                    <Price
                      variant="cart"
                      amount={product.price}
                      previous={product.oldPrice}
                    />
                    <button
                      className="icon-button absolute top-2 right-2 md:top-4 md:right-4"
                      aria-label={`Remove ${product.name}`}
                      onClick={() => setQuantity(id, 0)}
                    >
                      <Icon name="close" />
                    </button>
                    <div className="mt-auto flex items-center justify-between gap-2">
                      <Quantity
                        className="w-28"
                        value={quantity}
                        onChange={(value) => setQuantity(id, value)}
                        label={`${product.name} quantity`}
                      />
                      <strong>{money(product.price * quantity)}</strong>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="pt-4 max-md:flex max-md:flex-1 max-md:flex-col max-md:gap-6 md:ml-28">
            <Totals items={items} />
            <Link
              className="button mt-auto w-full md:mt-6"
              href={`/checkout/information${demo ? "?demo=1" : ""}`}
              onClick={onClose}
            >
              Checkout
            </Link>
          </div>
        </>
      ) : (
        <div className="grid justify-items-start gap-6">
          <p>Your cart is empty.</p>
          <Link className="button" href="/products" onClick={onClose}>
            Continue shopping
          </Link>
        </div>
      )}
    </section>
  );
}
