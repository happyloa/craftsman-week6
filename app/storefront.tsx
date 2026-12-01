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
import { NewsletterForm, PolicyLinks, PurchaseControls } from "./shop";
import { Brand, Price } from "./ui";

export function Footer() {
  return (
    <footer id="contact">
      <section className="newsletter" aria-labelledby="newsletter-heading">
        <div className="site-container newsletter-inner">
          <h2 id="newsletter-heading">
            Subscribe for news
            <br />
            and special offers!
          </h2>
          <NewsletterForm />
        </div>
      </section>
      <div className="footer-bar">
        <div className="site-container footer-inner">
          <Brand />
          <p>© 2020. All Rights Reserved.</p>
          <PolicyLinks />
        </div>
      </div>
    </footer>
  );
}

type CardOptions = {
  home?: boolean;
  hideOnMobile?: boolean;
  catalog?: boolean;
};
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
        "product-card",
        options.catalog && "catalog-card",
        options.hideOnMobile && "catalog-desktop-extra",
      ]
        .filter(Boolean)
        .join(" ")}
      style={style}
      data-product={id}
      data-aos={options.catalog ? "fade-up" : undefined}
    >
      <Link href={"/products/" + id}>
        <div className="product-card-image">
          <img
            src={"/images/" + product.image}
            alt=""
            loading={row === 1 && options.catalog ? "eager" : "lazy"}
          />
          {previousPrice && <span className="sale-label">On Sale</span>}
        </div>
        <h3>
          {options.home && id === "sumo-vase"
            ? "Brotherhood Vase"
            : product.name}
        </h3>
        <Price amount={product.price} previous={previousPrice} />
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
      className="product-rail"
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
      <nav className="categories" aria-label="Product categories">
        <ul className="site-container">
          {categories.map(({ name, count }) => (
            <li key={name}>
              <Link
                href={catalogHref(name)}
                aria-current={category === name ? "page" : undefined}
              >
                {name}
                <sup>{count}</sup>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="site-container catalog">
        <h1 className="sr-only">
          Products{category === "All" ? "" : " – " + category}
        </h1>
        <ul
          className={"catalog-grid" + (masonry ? " catalog-grid--masonry" : "")}
        >
          {visible.map((id) => (
            <ProductCard
              key={id}
              id={id}
              options={{
                catalog: true,
                hideOnMobile: masonry && id === "couple-collection",
                home: page === 3,
              }}
            />
          ))}
        </ul>
        {category === "All" && (
          <nav className="pagination" aria-label="Catalog pages">
            {[1, 2, 3].map((number) => (
              <Link
                key={number}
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
      <div className="site-container detail">
        <div className="detail-main">
          <div className="detail-photo">
            <img
              src={"/images/" + (tatami ? "tatami-detail.jpg" : product.image)}
              alt={product.name}
              fetchPriority="high"
            />
            {product.oldPrice && <span className="sale-label">On Sale</span>}
          </div>
          <div className="purchase-box">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span> / </span>
              <Link href="/products">Product</Link>
              <span> / </span>
              <Link href={catalogHref(product.category as Category)}>
                {product.category}
              </Link>
            </nav>
            <h1>{product.name}</h1>
            <div className="purchase-price">
              <Price amount={product.price} previous={product.oldPrice} />
            </div>
            <PurchaseControls key={id} id={id} />
          </div>
        </div>
        <div className="detail-description">
          <p>
            {tatami
              ? "This beautiful light grey cup comes from Taiwan. Add some minimalist scenes to your lifetime and use this cup for tea, coffee, dessert, or to place small items as a dish tray."
              : product.name +
                " is a ceramic piece from the CRAFTsMAN collection, made in Taiwan for use at home."}
          </p>
          <ul>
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
          className="related"
          aria-labelledby="related-heading"
          data-aos="fade-up"
        >
          <h2 className="site-container" id="related-heading">
            You might also like…
          </h2>
          <ProductRail items={recommended} />
        </section>
      )}
    </>
  );
}
