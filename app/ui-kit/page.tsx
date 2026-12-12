import Link from "next/link";
import { ButtonLink, Brand, Icon, Price } from "../ui";

const colors = [
  { label: "Brand", value: "#0E8A00", classes: "bg-brand text-white" },
  { label: "Ink", value: "#121212", classes: "bg-ink text-white" },
  { label: "Surface", value: "#F2F2F2", classes: "bg-surface text-ink" },
  {
    label: "White",
    value: "#FFFFFF",
    classes: "border border-subtle bg-white text-ink",
  },
];

const previews = [
  ["Reference", "/reference", "518"],
  ["首頁", "/", "1280 / 360"],
  ["商品列表", "/products", "1280 / 360"],
  ["Tatami Cup", "/products/tatami-cup", "1280 / 360"],
  ["購物車", "/cart?demo=1", "1280 / 360"],
  ["手機選單", "/menu", "360"],
  ["結帳資訊", "/checkout/information?demo=1", "1280 / 360"],
  [
    "結帳資訊（展開訂單）",
    "/checkout/information?demo=1&summary=expanded",
    "360",
  ],
  ["付款", "/checkout/payment?demo=1", "1280 / 360"],
  [
    "付款（展開聯絡及運送）",
    "/checkout/payment?demo=1&details=expanded",
    "360",
  ],
  ["完成", "/checkout/complete", "1280 / 360"],
];

export default function DesignSystem() {
  return (
    <main
      lang="zh-Hant"
      className="site-container max-w-4xl space-y-10 py-10 sm:py-16"
    >
      <header className="space-y-3">
        <Brand />
        <h1 className="text-section leading-tight">Design System</h1>
        <p className="text-muted">CRAFTsMAN 第六週切版作業的樣式與畫板預覽。</p>
      </header>
      <section className="space-y-4" aria-labelledby="palette">
        <h2 className="text-product" id="palette">
          色票
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {colors.map(({ label, value, classes }) => (
            <li
              key={label}
              className={"space-y-1 rounded-control p-4 " + classes}
            >
              <strong>{label}</strong>
              <p>{value}</p>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted">
          文字反白使用品牌綠與白字。頁面與購物車採用細捲軸。
        </p>
      </section>
      <section className="space-y-4" aria-labelledby="type">
        <h2 className="text-product" id="type">
          字型與元件
        </h2>
        <p className="text-display">Enjoy Your</p>
        <p>正文使用 Roboto。品牌字標使用 Raleway 900 Italic。</p>
        <div className="flex flex-wrap items-center gap-6">
          <ButtonLink href="/products">Shop now</ButtonLink>
          <Price amount={1080} previous={1200} />
          <Icon name="cart" />
        </div>
      </section>
      <section aria-labelledby="boards">
        <h2 className="mb-4 text-product" id="boards">
          畫板預覽
        </h2>
        <ul className="divide-y divide-subtle border-y border-subtle">
          {previews.map(([title, href, widths]) => (
            <li
              key={title}
              className="flex flex-wrap items-center justify-between gap-2 py-3"
            >
              <Link className="text-brand hover:underline" href={href}>
                {title}
              </Link>
              <span className="text-muted">{widths} px</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="space-y-3" aria-labelledby="reference">
        <h2 className="text-product" id="reference">
          Reference
        </h2>
        <ul className="flex flex-wrap gap-x-5 gap-y-3">
          <li>
            <a
              className="text-brand hover:underline"
              href="https://fonts.google.com/icons"
            >
              Material Design Icons
            </a>
          </li>
          <li>
            <a
              className="text-brand hover:underline"
              href="https://fonts.google.com/specimen/Raleway"
            >
              Raleway
            </a>
          </li>
          <li>
            <a
              className="text-brand hover:underline"
              href="https://fonts.google.com/specimen/Roboto"
            >
              Roboto
            </a>
          </li>
          <li>
            <a
              className="text-brand hover:underline"
              href="https://github.com/hexschool/webLayoutTraining1st/tree/master/week6"
            >
              六角學院圖片素材
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}
