import Image from "next/image";
import Link from "next/link";

type LocalSeoCountriesProps = {
  heading: string;
  cards: Array<{
    country: string;
    image: string;
    image_alt: string;
    content: string;
    slug?: string;
    link_url: string;
  }>;
};

export default function LocalSeoCountries({
  heading,
  cards,
}: LocalSeoCountriesProps) {
  return (
    <section className="bg-slate-50 py-10 lg:py-10 " >
      <div className="mx-auto w-[95%] 2xl:w-[80%]">
        <div
          className="text-center [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-homeblack lg:[&_h2]:text-4xl [&_p]:mt-2 [&_p]:text-homegrey"
          dangerouslySetInnerHTML={{ __html: heading }}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.country}
              href={card.link_url}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-lg"
            >
              <article>
                <div className="relative h-44 overflow-hidden bg-lightblue">
                  <Image
                    src={card.image}
                    alt={card.image_alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 95vw, (max-width: 1536px) 30vw, 400px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div
                    className="[&_h3]:font-bold [&_h3]:text-homeblack [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-6 [&_p]:text-homegrey"
                    dangerouslySetInnerHTML={{ __html: card.content }}
                  />
                  <span className="mt-4 inline-flex font-medium text-homeblack group-hover:text-pink group-hover:underline">
                    Learn More &rarr;
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
