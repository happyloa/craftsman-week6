import { Brand } from "./ui";
import { NewsletterForm, PolicyLinks } from "./store-interactions";
export function Footer() {
  return (
    <footer id="contact">
      <section
        className="bg-ink bg-[url('/images/footer.jpg')] bg-cover bg-center bg-no-repeat text-white max-md:relative max-md:before:absolute max-md:before:inset-0 max-md:before:bg-black/[.3754]"
        aria-labelledby="newsletter-heading"
      >
        <div className="site-container relative h-56 pt-6 md:h-[400px] md:pt-[84px]">
          <h2 className="text-section md:text-display" id="newsletter-heading">
            Subscribe for news
            <br />
            and special offers!
          </h2>
          <NewsletterForm />
        </div>
      </section>
      <div className="bg-ink text-white">
        <div className="site-container flex min-h-[268px] flex-col items-start pt-[23px] pb-6 md:min-h-[93px] md:flex-row md:items-center md:gap-4 md:py-0">
          <Brand />
          <p className="text-sm/4 text-muted-inverse max-md:order-2 max-md:mt-12">
            © 2020. All Rights Reserved.
          </p>
          <PolicyLinks className="mt-12 flex-col gap-4 text-inverse md:mt-0 md:ml-auto md:flex-row md:gap-12" />
        </div>
      </div>
    </footer>
  );
}
