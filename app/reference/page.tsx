import type { Metadata } from "next";

export const metadata: Metadata = { title: "Reference" };

export default function ReferencePage() {
  return (
    <main className="mx-auto min-h-[580px] max-w-[518px] px-[clamp(25px,13.71vw,71px)] py-16 text-black [font-family:Helvetica_Neue,Helvetica,Arial,sans-serif]">
      <h1 className="sr-only">Reference</h1>
      <section>
        <h2 className="text-2xl/7 uppercase">Icon</h2>
        <div className="mt-6 ml-2.5">
          <h3 className="leading-[23px] uppercase">Material Design Icons</h3>
          <a
            className="block text-xs/[14px] wrap-anywhere hover:underline"
            href="https://fonts.google.com/icons"
          >
            https://material.io/tools/icons/?style=baseline
          </a>
        </div>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl/7 uppercase">Font</h2>
        <div className="mt-6 ml-2 space-y-6">
          <div>
            <p className="text-xs/[14px] text-muted">Logo</p>
            <h3 className="leading-[23px] uppercase">Raleway</h3>
            <a
              className="block text-xs/[14px] wrap-anywhere hover:underline"
              href="https://fonts.google.com/specimen/Raleway"
            >
              https://fonts.google.com/specimen/Raleway
            </a>
          </div>
          <div>
            <p className="text-xs/[14px] text-muted">Text</p>
            <h3 className="leading-[23px] uppercase">Roboto</h3>
            <a
              className="block text-xs/[14px] wrap-anywhere hover:underline"
              href="https://fonts.google.com/specimen/Roboto"
            >
              https://fonts.google.com/specimen/Roboto
            </a>
          </div>
        </div>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl/7 uppercase">Image</h2>
        <div className="mt-6 ml-2">
          <h3 className="leading-[23px] uppercase">Unsplash</h3>
          <a
            className="block text-xs/[14px] wrap-anywhere hover:underline"
            href="https://unsplash.com/collections/9973363/craftsman"
          >
            https://unsplash.com/collections/9973363/craftsman
          </a>
        </div>
      </section>
    </main>
  );
}
