"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import PlayIcon from "@/components/CommonComponent/PlayIcon";

const ReactPlayer = dynamic(() => import("react-player"), {
  ssr: false,
});

export default function VideoPlayer({
  video,
  thumbnail,
}: {
  video?: string;
  thumbnail?: string;
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!video) {
    return null;
  }

  return (
    <>
      {!isPlaying && (
        <button
          type="button"
          className="absolute inset-0 z-10 overflow-hidden rounded-xl"
          onClick={() => setIsPlaying(true)}
          aria-label="Play video testimonial"
        >
          {thumbnail ? (
            <Image
              src={thumbnail}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 816px"
              className="object-cover"
            />
          ) : (
            <span className="block h-full w-full bg-slate-900" />
          )}
          <span className="absolute inset-0 flex items-center justify-center bg-black/20">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-pink">
              <PlayIcon className="text-[32px] text-white" />
            </span>
          </span>
        </button>
      )}

      {isPlaying && (
        <ReactPlayer
          url={video}
          playing
          controls
          className="absolute z-10 top-0 left-0 w-full h-full"
          width="100%"
          height="100%"
          style={{ borderRadius: "1rem" }}
          config={{
            youtube: {
              playerVars: {
                modestbranding: 1,
                rel: 0,
              },
            },
          }}
        />
      )}
    </>
  );
}
