import Image from "next/image";
import Link from "next/link";

type LocalSeoSolutionsProps = {
  props: {
    title: string;
    description: string;
    card: Array<{
      title: string;
      description: string;
      icon: string;
      icon_alt: string;
      cta_text?: string;
      cta_url?: string;
    }>;
  };
};

export default function LocalSeoSolutions({ props }: LocalSeoSolutionsProps) {
  return (
    <section id="local-seo-solutions" className="scroll-mt-32 bg-white py-10 lg:py-10">
      <div className="mx-auto w-[95%] 2xl:w-[80%]">
        <div
          className="text-center [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-homeblack lg:[&_h2]:text-4xl  [&_p]:mx-auto [&_p]:mt-2 [&_p]:text-justify [&_p]:[text-align-last:center] [&_p]:text-homegrey"
          dangerouslySetInnerHTML={{
            __html: `<h2>${props.title}</h2>${props.description}`,
          }}
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {props.card.map((card) => (
     <article
  key={card.icon_alt}
  className="
    flex
    min-h-[180px]
    flex-col
    rounded-xl
    border-2
    border-lightblue
    bg-white
    p-5
    transition-all
    duration-300
    hover:-translate-y-1
    hover:shadow-lg
  "
>
  {/* Image + Title */}
  <div className="flex items-center gap-4">
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-lightblue">
      <Image
        src={card.icon}
        alt={card.icon_alt}
        width={38}
        height={38}
        loading="lazy"
      />
    </div>

    <h3 className="wrap-break-word text-[15px] font-bold leading-6 text-homeblack xl:text-[16px]">
      {card.title}
    </h3>
  </div>

  {/* Description */}
  <div
    className="
      mt-4
       line-height-[33px]
      w-full
      [&_p]:text-[16px]
      [&_p]:leading-6
      [&_p]:text-homegrey
      2xl:[&_p]:text-[18px]

    "
    dangerouslySetInnerHTML={{
      __html: card.description,
    }}
  />

  {/* CTA */}
  {card.cta_text && card.cta_url && (
    <Link
      href={card.cta_url}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-auto pt-3 text-sm font-medium text-homeblack hover:text-pink hover:underline"
    >
      {card.cta_text} &rarr;
    </Link>
  )}
</article>
          ))}
        </div>

        <div className="mt-8 text-center">
          {/* <Link
            href={button_url}
            className="inline-flex rounded-full bg-pinkdarker px-7 py-3 font-medium text-white transition-colors hover:bg-pink"
          >
            {button_text}
          </Link> */}
        </div>
      </div>
    </section>
  );
}
