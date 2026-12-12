"use client";
import Link from "next/link";
import { useState } from "react";
import { catalogHref, categories } from "./catalog";
import { Brand, Icon } from "./ui";
import { Modal } from "./modal";
import { useShop } from "./shop";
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
      <header
        className={hero ? "absolute inset-x-0 top-0 z-1" : "relative z-1"}
      >
        <div
          className={`site-container grid grid-cols-[1fr_auto_1fr] items-center md:flex md:h-[77px] ${hero ? "h-[60px] text-white md:[&>a]:text-ink" : "h-[61px]"}`}
        >
          <button
            className="icon-button md:hidden"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Icon name="menu" />
          </button>
          <Brand />
          <nav
            className="ml-auto hidden items-center gap-12 md:flex [&_a:hover]:text-brand"
            aria-label="Main navigation"
          >
            <Link
              className={product ? "font-bold text-brand" : undefined}
              href="/products"
              aria-current={product ? "page" : undefined}
            >
              Product
            </Link>
            <Link href="/#journal">Blog</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
          <button
            className={`icon-button justify-self-end md:ml-12 ${hero ? "" : "hover:text-brand"}`}
            aria-label="Open cart"
            onClick={openCart}
          >
            <Icon name="cart" />
          </button>
        </div>
      </header>
      <Modal
        className="drawer inset-0 m-0 size-full max-h-none max-w-none border-0 bg-white p-0 text-ink [--slide-offset:-100%]"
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

const menuRow =
  "flex min-h-[60px] w-full items-center justify-between border-b border-subtle text-2xl/7";

export function MenuPanel({
  onClose,
  onCart,
}: {
  onClose?: () => void;
  onCart?: () => void;
}) {
  const [expanded, setExpanded] = useState(true);
  return (
    <nav className="px-[15px] py-4" aria-label="Mobile navigation">
      <div className="mb-4 flex justify-between">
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
        className={menuRow}
        aria-expanded={expanded}
        aria-controls="menu-categories"
        onClick={() => setExpanded(!expanded)}
      >
        Product <Icon name="down" className={expanded ? "rotate-180" : ""} />
      </button>
      <ul
        id="menu-categories"
        hidden={!expanded}
        className="border-b border-subtle pt-[7px] pb-[9px]"
        onClick={onClose}
      >
        {categories.map(({ name, count }) => (
          <li key={name}>
            <Link
              className="block py-[5.5px] text-muted hover:text-brand"
              href={catalogHref(name)}
            >
              {name}
              <sup className="static align-super text-[0.6em] leading-[0]">
                {count}
              </sup>
            </Link>
          </li>
        ))}
      </ul>
      <Link className={menuRow} href="/#journal" onClick={onClose}>
        Blog
      </Link>
      <Link className={menuRow} href="/#contact" onClick={onClose}>
        Contact
      </Link>
    </nav>
  );
}
