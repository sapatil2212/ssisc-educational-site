import React from "react";

const YouTubeCard = () => {
  return (
    <div className="flex flex-col justify-center items-center mt-10 mb-10">
      <div className="mb-2">
        <span className="text-red-600 font-medium font-inter">
          Youtube video
        </span>
      </div>

      <div className="w-full max-w-4xl mx-auto bg-white rounded-xl p-2 hover:shadow-xl transition-shadow border relative font-inter">
        <div className="relative w-full pt-[56.25%]">
          <iframe
            className="absolute top-0 left-0 w-full h-full rounded-xl "
            src="https://www.youtube.com/embed/ksOp6_1BVzs?si=v9K-74D1_HOFOhAd"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
};

export default YouTubeCard;
