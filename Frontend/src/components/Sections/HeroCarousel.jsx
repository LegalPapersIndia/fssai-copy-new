// src/components/HeroCarousel.jsx
import { useState, useEffect } from "react";

import banner1 from "../../Assest/Banner1.jpg";
import banner2 from "../../Assest/Banner2.jpg";
import banner3 from "../../Assest/Banner3.webp";

const slides = [
  {
    id: 1,
    imageUrl: banner1,
    alt: "Food safety registration",
    caption: "Apply for Food Certificate Online",
  },
  {
    id: 2,
    imageUrl: banner2,
    alt: "Food business compliance India",
    caption: "Start Your Food Business with Registration",
  },
  {
    id: 3,
    imageUrl: banner3,
    alt: "Food registration India",
    caption: "Get Your Certificate in Simple Steps",
  },
];

const NOTICE_TEXT =
  "This is a private consultancy self-registration portal for Food Registration. Portal fees are consultancy in nature.";

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 pt-6 md:pt-8">
      <div className="relative mx-auto w-full max-w-screen-2xl h-64 sm:h-80 md:h-[420px] lg:h-[500px] overflow-hidden rounded-2xl shadow-xl ring-1 ring-gray-900/10 bg-gray-900">

        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          >
            <img
              src={slide.imageUrl}
              alt={slide.alt}
              className="w-full h-full object-cover"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex items-end">
              <div className="px-5 sm:px-8 md:px-12 pb-24 md:pb-20 max-w-3xl">
                <span className="block mb-3 h-1 w-12 rounded-full bg-orange-500"></span>
                <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight drop-shadow-lg leading-tight">
                  {slide.caption}
                </h2>
              </div>
            </div>
          </div>
        ))}

        {/* Bottom Notice Marquee */}
        <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-r from-orange-400/70 via-white/40 to-green-500/70 backdrop-blur-sm border-t border-white/10 text-white">
          <div className="flex items-center gap-3 px-4 sm:px-6 py-2.5">
            <span className="shrink-0 rounded bg-white px-2 py-0.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#FF671F]">
              Important
            </span>
            <div className="marquee-container relative flex-1 overflow-hidden">
              <div className="marquee inline-flex whitespace-nowrap text-xs sm:text-sm font-medium tracking-wide">
                <span className="mx-12">{NOTICE_TEXT}</span>
                <span className="mx-12">{NOTICE_TEXT}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-14 inset-x-0 md:inset-x-auto md:right-10 z-30 flex justify-center gap-2.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? "w-8 bg-white"
                  : "w-2 bg-white/60 hover:bg-white/90"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}