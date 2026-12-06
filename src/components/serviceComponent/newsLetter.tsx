"use client";
import { forwardRef, useState } from "react";
import Image from "next/image";
import { toast } from "react-hot-toast";
import { BASE_URL } from "@/util/api";

const NewsLetter = forwardRef<HTMLDivElement>((props, ref) => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    if (!value) {
      setError("");
    } else if (error && emailRegex.test(value)) {
      setError("");
    }
  };

  const handleBlur = () => {
    if (email && !emailRegex.test(email)) {
      setError("Invalid email format");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !emailRegex.test(email)) {
      setError("Invalid email format");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${BASE_URL}subscription/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.email || "Something went wrong!");
      }

      toast.success("Subscribed successfully");
      setEmail("");
      setError("");
    } catch (error: any) {
      toast.error(error?.message || "Something went wrong!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div ref={ref} className="w-full py-10">
      <div className="w-full px-4">
        <div className="w-full lg:w-[95%] 2xl:w-[77%] mx-auto bg-blue rounded-2xl flex gap-4 flex-col md:flex-row justify-around items-center py-10 px-6 shadow-lg">
          <Image
            src="/images/priya/girlbanner.png"
            alt="Girl"
            height={239}
            width={321}
            sizes="(max-width: 768px) 321px, 321px"
          />
          <div className="text-white text-center lg:w-1/2 max-w-[609px] sm:text-left">
            <h2 className="text-2xl font-semibold">
              Don&apos;t Miss Updates From Us!
            </h2>
            <p className="text-sm mt-5">
              Sign up now for our newsletter to receive a list of newly added
              high DA sites and limited-time offers every week.
            </p>
            <form
              onSubmit={handleSubmit}
              className="mt-4 flex flex-col sm:flex-row items-center sm:items-start gap-2"
            >
              <div className="flex flex-col relative w-full sm:w-auto">
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="E-mail Address"
                  className="w-full sm:w-64 h-11 px-4 rounded-md border border-gray-300 bg-white text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
                  required
                />
                {error && (
                  <p className="text-yellow-300 font-medium text-xs mt-1 sm:absolute sm:top-full sm:left-0 sm:mt-1 whitespace-nowrap">
                    {error}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto h-11 px-6 bg-white text-pink hover:bg-pink hover:text-white font-semibold rounded-md transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap flex items-center justify-center shrink-0"
                disabled={isSubmitting || (!!error && email.length > 0)}
              >
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
});

NewsLetter.displayName = "NewsLetter";

export default NewsLetter;
