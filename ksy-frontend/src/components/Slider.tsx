import { useEffect, useRef } from "react";
import BlazeSlider from "blaze-slider";
import "blaze-slider/dist/blaze.css";

interface SliderProps {
  imageUrls: string[];
}

export const Slider = ({ imageUrls }: SliderProps) => {
  const sliderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sliderRef.current) return;

    const slider = new BlazeSlider(sliderRef.current, {
      all: {
        slidesToShow: 1,
        slideGap: "0px",
        enableAutoplay: true,
        autoplayInterval: 4000,
        enablePagination: true,
      },
    });

    return () => slider.destroy();
  }, []);

  return (
    <div ref={sliderRef} className="blaze-slider relative">
      <div className="blaze-container">
        <div className="blaze-track-container">
          <div className="blaze-track">
            {imageUrls.map((url, index) => (
              <div className="relative" key={`banner_${index}`}>
                <img
                  src={url}
                  alt={`banner_${index}`}
                  className="w-full h-100 md:h-130 object-cover"
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  decoding="async"
                />
                <div className="absolute inset-0 bg-[#1D2025]/50" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div
        className="blaze-pagination
    absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3
    [&>button]:w-3
    [&>button]:h-3
    [&>button]:rounded-full
    [&>button]:bg-white/50
    [&>button]:cursor-pointer
    [&>button]:text-transparent
    [&>button.active]:bg-white
    [&>button.active]:scale-125"
      ></div>
    </div>
  );
};
