import { Footer } from "./footer";
import { featureStories } from "./catalog";
import { Header } from "./header";
import { StoryButton } from "./store-interactions";
import { ProductRail } from "./storefront";
import { ButtonLink } from "./ui";

export default function Home() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/images/index-1.jpg"
        fetchPriority="high"
      />
      <Header hero />
      <main>
        <section className="relative flex min-h-[640px] md:block md:min-h-[800px]">
          <div className="absolute inset-0 bg-[url('/images/index-1.jpg')] bg-cover bg-center max-md:after:absolute max-md:after:inset-0 max-md:after:bg-black/[.375] md:left-[calc(50%+15px)]" />
          <div className="site-container relative max-md:pb-[120px] max-md:text-center max-md:text-white pt-[188px] md:pt-[236px]">
            <div className="max-w-[445px] max-md:mx-auto md:w-[42%]">
              <h1 className="text-display md:max-lg:text-[42px]">
                Enjoy Your
                <br />
                Minimalist <br className="md:hidden" />
                Lifestyle.
              </h1>
              <p className="mt-6 text-muted-inverse md:text-product md:text-muted">
                The best crafts in Taiwan. Get your free shipping on the first
                order.
              </p>
            </div>
            <ButtonLink
              href="/products"
              className="max-md:absolute max-md:inset-x-0 max-md:bottom-6 max-md:w-full md:mt-12 md:min-w-40"
            >
              Shop now
            </ButtonLink>
          </div>
        </section>
        <section
          id="journal"
          className="site-container grid gap-6 pt-12 pb-[47px] md:gap-8 md:py-18"
          aria-label="From the studio"
        >
          {featureStories.map((story) => (
            <article
              className="group flex flex-col gap-4 md:grid md:grid-cols-12 md:items-center md:gap-x-[30px]"
              data-aos="fade-up"
              key={story.id}
            >
              <img
                className="w-full object-cover max-md:aspect-[330/244] md:col-span-6 md:col-start-1 md:row-start-1 md:h-[400px] md:group-even:col-start-7"
                src={"/images/" + story.image}
                alt={story.alt}
                loading="lazy"
              />
              <div className="max-md:flex max-md:flex-col max-md:items-start md:col-span-4 md:col-start-8 md:row-start-1 md:group-even:col-start-2 md:group-even:text-right">
                <h2 className="text-2xl/7">{story.title}</h2>
                <p className="mt-4 mb-6 text-muted">{story.text}</p>
                <StoryButton title={story.title} text={story.more} />
              </div>
            </article>
          ))}
        </section>
        <section
          className="bg-black bg-[url('/images/index-5.jpg')] bg-cover bg-center bg-no-repeat text-white"
          aria-label="Art director"
        >
          <div className="site-container flex min-h-[400px] flex-col items-start justify-between py-6 md:grid md:grid-cols-12 md:items-center md:gap-[30px] md:py-0">
            <blockquote
              className="text-section font-bold md:col-span-4"
              data-aos="fade-up"
            >
              “I want to make the life more simple by crafts.”
            </blockquote>
            <div className="md:col-span-3 md:col-start-10" data-aos="fade-up">
              <p className="text-muted-inverse">Art Director</p>
              <h2 className="text-2xl/7 font-normal">Hsiao-Ming Chen</h2>
              <div className="mt-4 flex gap-[23px] text-sm/4 font-bold text-brand md:gap-6 [&_a:hover]:underline">
                <a href="https://www.instagram.com/">Instagram</a>
                <a href="https://x.com/">Twitter</a>
              </div>
            </div>
          </div>
        </section>
        <section
          className="py-12 md:py-18"
          aria-label="Featured products"
          data-aos="fade-up"
        >
          <ProductRail
            items={[
              "tatami-cup",
              "couple-collection",
              "sumo-vase",
              "baifan-bowl",
            ]}
            home
          />
        </section>
      </main>
      <Footer />
    </>
  );
}
