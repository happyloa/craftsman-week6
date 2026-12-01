import { featureStories } from "./catalog";
import { Header, StoryButton } from "./shop";
import { Footer, ProductRail } from "./storefront";
import { ButtonLink } from "./ui";

export default function Home() {
  return (
    <>
      <Header hero />
      <main>
        <section className="home-hero">
          <div className="home-hero-photo" />
          <div className="site-container hero-inner">
            <div className="hero-copy">
              <h1>
                Enjoy Your
                <br />
                Minimalist <br className="mobile-break" />
                Lifestyle.
              </h1>
              <p>
                The best crafts in Taiwan. Get your free shipping on the first
                order.
              </p>
            </div>
            <ButtonLink href="/products" className="hero-button">
              Shop now
            </ButtonLink>
          </div>
        </section>
        <section
          id="journal"
          className="site-container features"
          aria-label="From the studio"
        >
          {featureStories.map((story) => (
            <article className="feature" data-aos="fade-up" key={story.id}>
              <img
                src={"/images/" + story.image}
                alt={story.alt}
                loading="lazy"
              />
              <div className="feature-copy">
                <h2>{story.title}</h2>
                <p>{story.text}</p>
                <StoryButton title={story.title} text={story.more} />
              </div>
            </article>
          ))}
        </section>
        <section className="artist" aria-label="Art director">
          <div className="site-container artist-inner">
            <blockquote data-aos="fade-up">
              “I want to make the life more simple by crafts.”
            </blockquote>
            <div className="artist-bio" data-aos="fade-up">
              <p>Art Director</p>
              <h2>Hsiao-Ming Chen</h2>
              <div className="artist-links">
                <a href="https://www.instagram.com/">Instagram</a>
                <a href="https://x.com/">Twitter</a>
              </div>
            </div>
          </div>
        </section>
        <section
          className="home-products"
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
