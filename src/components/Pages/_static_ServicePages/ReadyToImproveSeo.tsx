import Link from "next/link";

export default function ReadyToImproveSeo() {
  return (
    <section className="w-full bg-white py-8">
      <div className="mx-auto w-full px-4 sm:px-5 min-[1180px]:w-[95%] 2xl:w-[80%]">
        <div className="rounded-[18px] bg-linear-to-r/srgb from-blue to-pink px-5 py-8 text-center text-white sm:px-8 lg:py-10">
          <h2 className="text-[26px] font-bold leading-tight sm:text-[32px] lg:text-[36px]">
            Ready To Improve Your SEO?
          </h2>
          <p className="mt-3 text-[14px] font-medium leading-6 text-white/90 sm:text-[16px]">
            Start Your Free Trial Today And See The Difference Our Tools Can Make.
          </p>
          <Link
            href="/contact-us/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-linear-to-r/srgb from-pink to-blue px-8 text-[14px] font-semibold text-white transition hover:bg-lightpink"
          >
            Connect Today!
          </Link>
        </div>
      </div>
    </section>
  );
}
