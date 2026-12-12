import Link from "next/link";
import type { ReactNode } from "react";
import { money } from "./catalog";

const paths = {
  menu: "M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z",
  cart: "M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2ZM1 2v2h2l3.6 7.59-1.35 2.45C4.5 15.37 5.46 17 7 17h12v-2H7l1.1-2h7.45c.75 0 1.41-.41 1.75-1.03L20.88 5.5c.37-.66-.11-1.5-.87-1.5H5.21l-.94-2H1Zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2Z",
  back: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2Z",
  close:
    "M18.3 5.71 12 12l6.3 6.29-1.41 1.41L10.59 13.41 4.29 19.7l-1.41-1.41L9.17 12 2.88 5.71 4.29 4.3l6.3 6.29 6.3-6.29z",
  down: "M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z",
  left: "M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z",
  minus: "M5 11h14v2H5z",
  plus: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z",
  dropdown: "m7 10 5 5 5-5z",
  check: "m9 16.17-4.17-4.17-1.42 1.41L9 19 21 7l-1.41-1.41z",
} as const;

export function Icon({
  name,
  className,
}: {
  name: keyof typeof paths;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function Brand({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-block w-max font-brand text-2xl/[29px] font-black italic ${className}`}
    >
      Craftsman
    </Link>
  );
}

const priceStyles = {
  inline: "inline-flex items-baseline gap-2",
  card: "flex items-baseline gap-2 leading-[19px]",
  catalog: "flex items-baseline gap-2 text-sm/[19px] md:text-base/[19px]",
  cart: "inline-flex items-baseline gap-2 text-sm/4 text-muted md:text-base/[19px] [&_del]:text-[12px] md:[&_del]:text-[14px]",
  detail:
    "flex flex-col-reverse items-end text-2xl/7 font-bold [&_del]:text-base/[22px] [&_del]:font-normal",
};
export function Price({
  amount,
  previous,
  variant = "inline",
}: {
  amount: number;
  previous?: number;
  variant?: keyof typeof priceStyles;
}) {
  return (
    <span className={priceStyles[variant]}>
      <span>{money(amount)}</span>
      {previous !== undefined && (
        <del className="text-subtle contrast-more:text-muted">
          {money(previous)}
        </del>
      )}
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`button ${className}`}>
      {children}
    </Link>
  );
}
