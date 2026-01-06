"use client";

import { useEffect, useRef, useState } from "react";

const textReviews = [
  {
    email: "dkmishra@gmail.com",
    text: "Bro this zoro shirt is so fire..... Liked the print and design. LOVED IT!",
  },
  {
    email: "anitapandey98@gmail.com",
    text: "Really impressed with the replacemenet and support process. Thanks.",
  },
  {
    email: "rahul19@gmail.com",
    text: "I thought the print would fade, but it’s still vibrant after multiple washes.",
  },
  {
    email: "ommydv05@gmail.com",
    text: "Perfect gift, my zoro- fan friend loved the zoro Tshirt.",
  },
  {
    email: "vermasns56@gmail.com",
    text: "Received compliments the first day I wore it!",
  },
  {
    email: "arjunpat5@gmail.com",
    text: "Packaging was secure and delivery was prompt.",
  },
  {
    email: "AishShah@gmail.com",
    text: "Fabric feels premium for the price.",
  },
  {
    email: "shubgio@gmail.com",
    text: "Easy returns process and helpful support.",
  },
];

export default function TextReviewCarousel({ theme = "dark" }: { theme?: "dark" | "light" }) {
  const reviewsRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = reviewsRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
  };

  const scrollByOne = (direction: "left" | "right") => {
    const el = reviewsRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-card]');
    if (!card) return;
    const cardWidth = card.offsetWidth + 24;
    el.scrollBy({ left: direction === "right" ? cardWidth : -cardWidth, behavior: "smooth" });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      updateScrollButtons();
    }, 100);

    const el = reviewsRef.current;
    if (!el) return;

    el.addEventListener("scroll", updateScrollButtons);
    window.addEventListener("resize", updateScrollButtons);

    return () => {
      el.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
      clearTimeout(timer);
    };
  }, []);

  const isLight = theme === "light";

  return (
    <section className={`py-16 ${isLight ? 'bg-white text-black' : 'bg-black text-white'}`}>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10">
        Customer Reviews
      </h2>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <button
          onClick={() => canScrollLeft && scrollByOne("left")}
          disabled={!canScrollLeft}
          className={`absolute left-2 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full shadow ${isLight ? 'bg-black text-white' : 'bg-white text-black'} ${!canScrollLeft ? 'opacity-40 cursor-not-allowed' : ''}`}
          aria-label="Scroll reviews left"
        >
          ‹
        </button>

        <button
          onClick={() => canScrollRight && scrollByOne("right")}
          disabled={!canScrollRight}
          className={`absolute right-2 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full shadow ${isLight ? 'bg-black text-white' : 'bg-white text-black'} ${!canScrollRight ? 'opacity-40 cursor-not-allowed' : ''}`}
          aria-label="Scroll reviews right"
        >
          ›
        </button>

        <div
          ref={reviewsRef}
          className="flex gap-6 overflow-x-auto px-2 scrollbar-hide scroll-smooth py-2"
        >
          {textReviews.map((r, i) => (
            <div key={i} data-card className="flex-shrink-0 w-[85%] sm:w-[46%] lg:w-[23%]">
              <div className={`${isLight ? 'bg-white border border-gray-200' : 'bg-gray-900 border border-gray-700'} rounded-xl p-5 min-h-[160px] h-full`}>
                <div className={`${isLight ? 'text-gray-600' : 'text-gray-300'} text-sm font-medium`}>{r.email}</div>
                <div className={`my-2 border-t ${isLight ? 'border-gray-200' : 'border-gray-800'}`} />
                <div className={`${isLight ? 'text-gray-800' : 'text-gray-200'} text-sm leading-relaxed mt-3`}>{r.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
