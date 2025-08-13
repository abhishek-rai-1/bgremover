import { useState } from "react";
import { assets } from "../assets/assets";

export const BgSlider = () => {
  const [slider, setSlider] = useState(50);

  const handleSlider = (e) => {
    setSlider(e.target.value);
  };

  return (
    <div className="space-y-10 py-10">
      <h2 className="text-center font-semibold bg-gradient-to-r from-gray-900 to-gray-400 bg-clip-text text-transparent text-2xl md:text-3xl lg:text-4xl">
        Remove Background With High Quality and Accuracy
      </h2>

      <div className="rounded-xl relative overflow-hidden max-w-3xl w-full m-auto">
        {/* background image*/}
        <img
          style={{ clipPath: `inset(0 ${100.2 - slider}% 0 0)` }}
          src={assets.image_w_bg}
          alt="image-w-bg"
        />

        {/* forground image*/}
        <img
          style={{ clipPath: `inset(0 0 0 ${slider}%)` }}
          src={assets.image_wo_bg}
          alt="image-wo-bg"
          className="absolute left-0 top-0 w-full h-full"
        />

        {/* slider*/}
        <input
          type="range"
          min={0}
          max={100}
          value={slider}
          onChange={handleSlider}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 slider w-full"
        />
      </div>
    </div>
  );
};
