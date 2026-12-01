"use client";

import Link from "next/link";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  catalogHref,
  categories,
  money,
  products,
  type ProductId,
} from "./catalog";
import { Brand, ButtonLink, Icon, Price } from "./ui";

export type Cart = Partial<Record<ProductId, number>>;
export type Shipping = {
  email: string;
  name: string;
  phone: string;
  country: string;
  city: string;
  address: string;
};
const sampleCart: Cart = { "tatami-cup": 1, "baifan-bowl": 2 };

const cartKey = "craftsman-cart-v1";
const ShopContext = createContext<{
  items: Cart;
  sampleItems: Cart;
  setSampleQuantity: (id: ProductId, quantity: number) => void;
  setQuantity: (id: ProductId, quantity: number) => void;
  addItem: (id: ProductId, quantity: number) => void;
  clearCart: (demo: boolean) => void;
  openCart: () => void;
  shipping: Shipping | null;
  setShipping: (shipping: Shipping | null) => void;
} | null>(null);

function readCart(raw: string | null): Cart {
  try {
    const data = JSON.parse(raw ?? "{}");
    return Object.fromEntries(
      Object.keys(products).flatMap((id) => {
        const quantity = data?.[id];
        return Number.isSafeInteger(quantity) && quantity > 0
          ? [[id, Math.min(quantity, 99)]]
          : [];
      }),
    );
  } catch {
    return {};
  }
}

function updateQuantity(cart: Cart, id: ProductId, quantity: number): Cart {
  const result = { ...cart };
  if (quantity <= 0) delete result[id];
  else result[id] = Math.min(quantity, 99);
  return result;
}

export function cartTotals(items: Cart) {
  const entries = Object.entries(items) as [ProductId, number][];
  const count = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const subtotal = entries.reduce(
    (sum, [id, quantity]) => sum + products[id].price * quantity,
    0,
  );
  const shipping = count ? 80 : 0;
  return { entries, count, subtotal, shipping, total: subtotal + shipping };
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Cart>({});
  const [sampleItems, setSampleItems] = useState<Cart>(sampleCart);
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [shipping, setShipping] = useState<Shipping | null>(null);

  useEffect(() => {
    try {
      setItems(readCart(localStorage.getItem(cartKey)));
    } catch {
      /* Storage is optional. */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem(cartKey, JSON.stringify(items));
      } catch {
        /* Storage is optional. */
      }
    }
  }, [items, ready]);

  function setQuantity(id: ProductId, quantity: number) {
    setItems((current) => updateQuantity(current, id, quantity));
  }
  function addItem(id: ProductId, quantity: number) {
    setItems((current) =>
      updateQuantity(current, id, (current[id] ?? 0) + quantity),
    );
    setCartOpen(true);
  }

  return (
    <ShopContext.Provider
      value={{
        items,
        sampleItems,
        setSampleQuantity: (id, quantity) =>
          setSampleItems((current) => updateQuantity(current, id, quantity)),
        setQuantity,
        addItem,
        clearCart: (demo) => (demo ? setSampleItems(sampleCart) : setItems({})),
        openCart: () => setCartOpen(true),
        shipping,
        setShipping,
      }}
    >
      {children}
      <Modal
        className="cart-dialog"
        label="Cart List"
        open={cartOpen}
        onClose={() => setCartOpen(false)}
      >
        <CartPanel
          items={items}
          setQuantity={setQuantity}
          onClose={() => setCartOpen(false)}
        />
      </Modal>
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error("Missing shop provider");
  return context;
}

function Modal({
  children,
  label,
  className,
  open,
  onClose,
}: {
  children: ReactNode;
  label: string;
  className: string;
  open: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog?.open) dialog?.showModal();
    if (!open && dialog?.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {children}
    </dialog>
  );
}

export function Header({
  hero = false,
  product = false,
}: {
  hero?: boolean;
  product?: boolean;
}) {
  const { openCart } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <header className={`site-header ${hero ? "site-header--hero" : ""}`}>
        <div className="site-container header-inner">
          <button
            className="icon-button mobile-menu-trigger"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Icon name="menu" />
          </button>
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link
              className={product ? "active" : undefined}
              href="/products"
              aria-current={product ? "page" : undefined}
            >
              Product
            </Link>
            <Link href="/#journal">Blog</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
          <button
            className="icon-button header-cart"
            aria-label="Open cart"
            onClick={openCart}
          >
            <Icon name="cart" />
          </button>
        </div>
      </header>
      <Modal
        className="menu-dialog"
        label="Main navigation"
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      >
        <MenuPanel
          onClose={() => setMenuOpen(false)}
          onCart={() => {
            setMenuOpen(false);
            openCart();
          }}
        />
      </Modal>
    </>
  );
}

export function MenuPanel({
  onClose,
  onCart,
}: {
  onClose?: () => void;
  onCart?: () => void;
}) {
  const [expanded, setExpanded] = useState(true);
  return (
    <nav className="menu-panel" aria-label="Mobile navigation">
      <div className="menu-actions">
        {onClose ? (
          <button
            className="icon-button"
            aria-label="Close menu"
            onClick={onClose}
          >
            <Icon name="back" />
          </button>
        ) : (
          <Link className="icon-button" href="/" aria-label="Back to home">
            <Icon name="back" />
          </Link>
        )}
        {onCart ? (
          <button
            className="icon-button"
            aria-label="Open cart"
            onClick={onCart}
          >
            <Icon name="cart" />
          </button>
        ) : (
          <Link
            className="icon-button"
            href="/cart?demo=1"
            aria-label="Open cart"
          >
            <Icon name="cart" />
          </Link>
        )}
      </div>
      <button
        className="menu-section"
        aria-expanded={expanded}
        aria-controls="menu-categories"
        onClick={() => setExpanded(!expanded)}
      >
        Product <Icon name="down" className={expanded ? "rotate-180" : ""} />
      </button>
      <ul
        id="menu-categories"
        hidden={!expanded}
        className="menu-categories"
        onClick={onClose}
      >
        {categories.map(({ name, count }) => (
          <li key={name}>
            <Link href={catalogHref(name)}>
              {name}
              <sup>{count}</sup>
            </Link>
          </li>
        ))}
      </ul>
      <Link className="menu-section" href="/#journal" onClick={onClose}>
        Blog
      </Link>
      <Link className="menu-section" href="/#contact" onClick={onClose}>
        Contact
      </Link>
    </nav>
  );
}

export function Quantity({
  value,
  onChange,
  label = "Quantity",
}: {
  value: number;
  onChange: (quantity: number) => void;
  label?: string;
}) {
  return (
    <div className="quantity" role="group" aria-label={label}>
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

export function PurchaseControls({ id }: { id: ProductId }) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useShop();
  return (
    <>
      <div className="purchase-quantity">
        <Quantity value={quantity} onChange={setQuantity} />
      </div>
      <button
        type="button"
        className="button purchase-button"
        onClick={() => addItem(id, quantity)}
      >
        Add to cart
      </button>
    </>
  );
}

export function Totals({ items }: { items: Cart }) {
  const { subtotal, shipping, total } = cartTotals(items);
  return (
    <dl className="totals">
      <div>
        <dt>Subtotal</dt>
        <dd>{money(subtotal)}</dd>
      </div>
      <div>
        <dt>Shipping</dt>
        <dd>{money(shipping)}</dd>
      </div>
      <div className="totals-final">
        <dt>Total</dt>
        <dd>{money(total)}</dd>
      </div>
    </dl>
  );
}

function CartPanel({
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
  return (
    <section className="cart-panel">
      <div className="cart-heading">
        <h2>
          Cart List <sup>{count}</sup>
        </h2>
        {onClose ? (
          <button
            className="icon-button"
            aria-label="Close cart"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        ) : (
          <Link
            className="icon-button"
            href="/products/tatami-cup"
            aria-label="Close cart"
          >
            <Icon name="close" />
          </Link>
        )}
      </div>
      {entries.length ? (
        <>
          <ul className="cart-items">
            {entries.map(([id, quantity]) => {
              const product: import("./catalog").Product = products[id];
              return (
                <li key={id} className="cart-item">
                  <Link
                    className="cart-item-image"
                    href={`/products/${id}`}
                    onClick={onClose}
                  >
                    <img src={`/images/${product.image}`} alt={product.name} />
                  </Link>
                  <div className="cart-item-info">
                    <Link
                      className="cart-item-name"
                      href={`/products/${id}`}
                      onClick={onClose}
                    >
                      {product.name}
                    </Link>
                    <Price amount={product.price} previous={product.oldPrice} />
                    <button
                      className="icon-button remove-item"
                      aria-label={`Remove ${product.name}`}
                      onClick={() => setQuantity(id, 0)}
                    >
                      <Icon name="close" />
                    </button>
                    <div className="cart-item-bottom">
                      <Quantity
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
          <div className="cart-footer">
            <Totals items={items} />
            <Link
              className="button cart-checkout"
              href={`/checkout/information${demo ? "?demo=1" : ""}`}
              onClick={onClose}
            >
              Checkout
            </Link>
          </div>
        </>
      ) : (
        <div className="cart-empty">
          <p>Your cart is empty.</p>
          <Link className="button" href="/products" onClick={onClose}>
            Continue shopping
          </Link>
        </div>
      )}
    </section>
  );
}

export function CartPreview({ demo }: { demo: boolean }) {
  const shop = useShop();
  return (
    <div className="cart-preview">
      <div className="cart-veil" />
      <CartPanel
        items={demo ? shop.sampleItems : shop.items}
        setQuantity={demo ? shop.setSampleQuantity : shop.setQuantity}
        demo={demo}
      />
    </div>
  );
}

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
      <ul aria-label="Store policies" className={`policy-links ${className}`}>
        {(Object.keys(policies) as (keyof typeof policies)[]).map((name) => (
          <li key={name}>
            <button type="button" onClick={() => setPolicy(name)}>
              {name}
            </button>
          </li>
        ))}
      </ul>
      <Modal
        className="story-dialog"
        label={policy ?? "Store policies"}
        open={policy !== null}
        onClose={() => setPolicy(null)}
      >
        {policy && (
          <div className="story-dialog-content">
            <button
              className="icon-button"
              aria-label="Close policy"
              onClick={() => setPolicy(null)}
            >
              <Icon name="close" />
            </button>
            <h2>{policy}</h2>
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
        className="text-link font-bold"
        onClick={() => setOpen(true)}
      >
        Learn More
      </button>
      <Modal
        className="story-dialog"
        label={title}
        open={open}
        onClose={() => setOpen(false)}
      >
        <div className="story-dialog-content">
          <button
            className="icon-button"
            aria-label="Close story"
            onClick={() => setOpen(false)}
          >
            <Icon name="close" />
          </button>
          <h2>{title}</h2>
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
    <form className="newsletter-form" onSubmit={subscribe}>
      <input
        type="email"
        aria-label="Your email address"
        autoComplete="email"
        placeholder="Your email address"
        required
      />
      <button className="button" type="submit">
        Subscribe
      </button>
      <span className="newsletter-result" role="status">
        {subscribed ? "Thanks for subscribing to the demo." : ""}
      </span>
    </form>
  );
}

export function EmptyCheckout() {
  return (
    <div className="empty-checkout">
      <p>Your cart is empty.</p>
      <ButtonLink href="/products">Continue shopping</ButtonLink>
    </div>
  );
}
