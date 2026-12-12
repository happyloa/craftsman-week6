import Link from "next/link";
import type { CSSProperties } from "react";
import {
  catalogHref,
  categories,
  productIds,
  products,
  type Category,
  type Product,
  type ProductId,
} from "./catalog";
import { PurchaseControls } from "./shop";
import { Price } from "./ui";

type CardOptions = {
  home?: boolean;
  hideOnMobile?: boolean;
  catalog?: boolean;
  masonry?: boolean;
};
// Desktop grid starts from the XD artboard, in one-pixel rows.
const positions: Record<ProductId, [number, number]> = {
  "tatami-cup": [1, 1],
  "hana-vase": [2, 1],
  "baifan-bowl": [3, 1],
  "limdae-cup": [1, 458],
  "sumo-vase": [2, 588],
  "ceramic-vase": [3, 348],
  "kabi-mug": [1, 805],
  "shiro-plate": [2, 1045],
  "couple-collection": [3, 935],
};

function ProductCard({
  id,
  options = {},
}: {
  id: ProductId;
  options?: CardOptions;
}) {
  const product: Product = products[id];
  const previousPrice =
    options.home && id === "baifan-bowl" ? undefined : product.oldPrice;
  const [column, row] = positions[id];
  const style = {
    "--card-height": product.height + "px",
    "--card-column": column,
    "--card-row": row,
    "--card-span": product.height + 59,
  } as CSSProperties;
  return (
    <li
      className={[
        "min-w-0",
        !options.catalog &&
          "flex-[0_0_min(240px,76vw)] snap-start md:basis-[min(350px,80vw)]",
        options.masonry &&
          "lg:[grid-column:var(--card-column)] lg:[grid-row:var(--card-row)/span_var(--card-span)]",
        options.hideOnMobile && "max-lg:hidden",
        !options.catalog &&
          !options.home &&
          id === "couple-collection" &&
          "max-md:hidden",
        !options.catalog &&
          !options.home &&
          id === "baifan-bowl" &&
          "max-md:[&_del]:hidden",
      ]
        .filter(Boolean)
        .join(" ")}
      style={options.masonry ? style : undefined}
      data-aos={options.catalog ? "fade-up" : undefined}
    >
      <Link
        className="block focus-visible:-outline-offset-2"
        href={"/products/" + id}
      >
        <div
          className={
            "relative aspect-square " +
            (options.masonry
              ? "lg:h-(--card-height) lg:aspect-auto"
              : options.catalog
                ? "max-h-[350px]"
                : "")
          }
        >
          <img
            className="size-full object-cover"
            src={"/images/" + product.image}
            alt=""
            loading={row === 1 && options.catalog ? "eager" : "lazy"}
          />
          {previousPrice && (
            <span className="absolute top-1.5 right-2 text-sm/[21px] font-bold text-white md:top-3.5 md:right-4">
              On Sale
            </span>
          )}
        </div>
        <h3
          className={
            options.catalog
              ? "mt-[5px] text-xl/7 md:mt-1 md:text-product"
              : "mt-1 text-product"
          }
        >
          {options.home ? (product.featuredName ?? product.name) : product.name}
        </h3>
        <Price
          variant={options.catalog ? "catalog" : "card"}
          amount={product.price}
          previous={previousPrice}
        />
      </Link>
    </li>
  );
}

export function ProductRail({
  items,
  home,
}: {
  items: ProductId[];
  home?: boolean;
}) {
  return (
    <ul
      className="flex snap-x snap-proximity gap-4 overflow-x-auto scroll-px-(--container-inset) px-(--container-inset) [scrollbar-width:none] md:gap-[30px]"
      aria-label={home ? "Featured products" : "Related products"}
      tabIndex={0}
    >
      {items.map((id) => (
        <ProductCard key={id} id={id} options={{ home }} />
      ))}
    </ul>
  );
}

export function Catalog({
  category,
  page,
}: {
  category: Category;
  page: number;
}) {
  const masonry = page === 1 && category === "All";
  const available =
    category === "All"
      ? productIds
      : productIds.filter((id) => products[id].category === category);
  const visible =
    category !== "All" || page === 1
      ? available
      : page === 2
        ? ["couple-collection" as const]
        : ["sumo-vase" as const];
  return (
    <>
      <nav className="bg-surface" aria-label="Product categories">
        <ul className="site-container flex min-h-[51px] items-center gap-6 overflow-x-auto [scrollbar-width:none] md:min-h-[76px] md:gap-10">
          {categories.map(({ name, count }) => (
            <li key={name}>
              <Link
                className="whitespace-nowrap text-base/[19px] text-muted hover:text-brand aria-[current=page]:font-bold aria-[current=page]:text-brand contrast-more:aria-[current=page]:text-brand-hover md:text-2xl/7"
                href={catalogHref(name)}
                aria-current={category === name ? "page" : undefined}
              >
                {name}
                <sup className="static align-super text-[0.6em] leading-[0]">
                  {count}
                </sup>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="site-container pt-6 pb-12 md:pt-12 md:pb-18">
        <h1 className="sr-only">
          Products{category === "All" ? "" : " – " + category}
        </h1>
        <ul
          className={
            "grid grid-cols-2 gap-x-2 gap-y-6 md:gap-x-[30px] md:gap-y-12 lg:grid-cols-3 " +
            (masonry ? "lg:h-[1343px] lg:auto-rows-[1px] lg:gap-y-0" : "")
          }
        >
          {visible.map((id) => (
            <ProductCard
              key={id}
              id={id}
              options={{
                catalog: true,
                masonry,
                hideOnMobile: masonry && id === "couple-collection",
              }}
            />
          ))}
        </ul>
        {category === "All" && (
          <nav
            className="mt-12 flex justify-center gap-8 text-2xl/7 md:mt-18"
            aria-label="Catalog pages"
          >
            {[1, 2, 3].map((number) => (
              <Link
                key={number}
                className="aria-[current=page]:font-bold aria-[current=page]:text-brand aria-[current=page]:underline aria-[current=page]:underline-offset-2"
                href={catalogHref(category, number)}
                aria-label={"Page " + number}
                aria-current={number === page ? "page" : undefined}
              >
                {number}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </>
  );
}

export function ProductDetail({
  id,
  related = true,
}: {
  id: ProductId;
  related?: boolean;
}) {
  const product: Product = products[id];
  const tatami = id === "tatami-cup";
  const recommended: ProductId[] = tatami
    ? ["baifan-bowl", "kabi-mug", "limdae-cup", "couple-collection"]
    : productIds.filter((item) => item !== id).slice(0, 4);
  return (
    <>
      <div className="site-container md:pt-12">
        <div className="flex flex-col items-start md:grid md:grid-cols-12 md:gap-x-[30px]">
          <div className="relative max-md:-mx-[15px] max-md:aspect-square max-md:w-[calc(100%+30px)] md:col-span-8 md:col-start-1 md:row-start-1 md:h-[442px]">
            <img
              className="size-full object-cover"
              src={"/images/" + (tatami ? "tatami-detail.jpg" : product.image)}
              alt={product.name}
              fetchPriority="high"
            />
            {product.oldPrice && (
              <span className="absolute top-3.5 right-4 text-sm/[21px] font-bold text-white md:top-[22px] md:right-auto md:left-6">
                On Sale
              </span>
            )}
          </div>
          <div className="z-1 -mt-[35px] grid grid-cols-[minmax(0,150px)_1fr] gap-x-2 bg-white p-4 max-md:w-full md:col-start-8 md:col-end-13 md:row-start-1 md:mt-[75px] md:grid-cols-[120px_1fr] md:p-8 md:pr-0 lg:grid-cols-[140px_1fr]">
            <nav
              className="col-span-full text-muted [&_a:hover]:underline"
              aria-label="Breadcrumb"
            >
              <Link href="/">Home</Link>
              <span> / </span>
              <Link href="/products">Product</Link>
              <span> / </span>
              <Link href={catalogHref(product.category as Category)}>
                {product.category}
              </Link>
            </nav>
            <h1 className="col-span-full mt-[3px] mb-4 text-[32px]/[38px] md:mt-2 md:mb-0 md:text-[42px]/[57px] lg:text-[48px]">
              {product.name}
            </h1>
            <div className="justify-self-end max-md:col-start-2 max-md:row-start-3 max-md:self-end md:col-span-full md:mt-[15px] md:mb-6">
              <Price
                variant="detail"
                amount={product.price}
                previous={product.oldPrice}
              />
            </div>
            <PurchaseControls key={id} id={id} />
          </div>
        </div>
        <div className="mt-6 md:mt-12 md:grid md:grid-cols-12 md:gap-x-[30px]">
          <p className="md:col-span-5 md:text-xl/[30px]">
            {tatami
              ? "This beautiful light grey cup comes from Taiwan. Add some minimalist scenes to your lifetime and use this cup for tea, coffee, dessert, or to place small items as a dish tray."
              : product.name +
                " is a ceramic piece from the CRAFTsMAN collection, made in Taiwan for use at home."}
          </p>
          <ul className="mt-4 text-sm/[21px] text-muted md:col-span-4 md:col-start-6 md:mt-0 md:text-base">
            <li>Made in Taiwan</li>
            {tatami && (
              <>
                <li>8 x 8 x 6 cm</li>
                <li>Dishwasher and Microwave-safe</li>
              </>
            )}
          </ul>
        </div>
      </div>
      {related && (
        <section
          className="mt-12 pb-12 md:mt-18 md:pb-18"
          aria-labelledby="related-heading"
          data-aos="fade-up"
        >
          <h2
            className="site-container mb-4 text-[32px]/[38px] md:mb-6 md:leading-[46px]"
            id="related-heading"
          >
            You might also like…
          </h2>
          <ProductRail items={recommended} />
        </section>
      )}
    </>
  );
}
