import Link from "next/link";

type Props = {
  tags: any[];
};

export default function c({ tags }: Props) {
  if (!tags?.length) return null;

  return (
    <div className="hidden md:block h-full w-full md:w-[280px] lg:w-[320px] xl:w-[340px] shrink-0">
      <div className="leading-tight flex h-full w-full flex-col px-4 rounded-lg text-textGrey text-[18px]">
        <div className="w-full text-black ">
          <p className="text-[20px] border-b-2 border-pink pb-1 text-homeblack font-medium mb-4">
            Learn More
          </p>
        </div>

        <div className="flex-1 overflow-y-auto lg:border-r-2 border-grey">
          <ul className="flex flex-col gap-3 list-disc px-5">
            {tags.map((heading: any, index: number) => (
              <li
                key={heading?.id ?? `${heading?.slug_link}-${index}`}
                className={heading?.tag === "H3" ? "pl-4" : "pl-3"}
              >
                <Link
                  href={`/${heading?.page}/${heading?.category?.category_slug}/${heading?.slug_link}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue"
                >
                  {heading?.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
