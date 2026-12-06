"use client";

import ReactPlayer from "react-player";

export default function ClientVideoPlayer({
  video,
  onClose,
}: {
  video?: string;
  onClose: () => void;
}) {
  return (
    <div className="max-h-[250px] 2xl:max-h-[317px] w-full">
      <ReactPlayer
        url={video}
        controls
        playing={true}
        autoplay={true}
        className="w-full  max-h-[250px] 2xl:max-h-[317px]"
        width="100%"
        onClick={onClose}
      />
    </div>
  );
}
