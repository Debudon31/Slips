"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useAdmin } from "@/hooks/useAdmin";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import CategoryCarousel from "@/components/CategoryCarousel";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/firebase";

type Product = {
  ID: number;
  Description: string;
  ImageUrl1: string;
  Price: number;
  OriginalPrice?: number;
  Product: string;
  TopPick?: boolean;
  position?: number;
};

export default function Home() {
  const router = useRouter();
  const { totalItems, pulse } = useCart();
  const { user, loading } = useAuth();
  const { isAdmin, loading: adminLoading } = useAdmin(user);

  // Scroll animations for each section
  const heroSection = useScrollAnimation();
  const categorySection = useScrollAnimation();
  const topPicksSection = useScrollAnimation();

  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [heroSrc, setHeroSrc] = useState<string>("/mainpanel1.png");
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const updateHero = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      setHeroSrc(mobile ? "/mobilepanel.png" : "/mainpanel1.png");
    };
    updateHero();
    window.addEventListener("resize", updateHero);
    return () => window.removeEventListener("resize", updateHero);
  }, []);

  // Fetch inventory
  useEffect(() => {
    const fetchProducts = async () => {
      if (!db) return;
      const snap = await getDocs(collection(db!, "inventory"));
      const productsData = snap.docs.map(d => d.data() as Product);
      // Sort by position
      productsData.sort((a, b) => (a.position ?? 9999) - (b.position ?? 9999));
      setProducts(productsData);
    };
    fetchProducts();
  }, []);

  // Local search filtering
  const filtered = search
    ? products.filter(p =>
        p.Description.toLowerCase().includes(search.toLowerCase())
      )
    : products;

  // Group by category
  const grouped = filtered.reduce<Record<string, Product[]>>((acc, p) => {
    acc[p.Product] = acc[p.Product] || [];
    acc[p.Product].push(p);
    return acc;
  }, {});

  // Show four main categories once
  const categories = ["Football", "Streetwear", "Anime", "Korean"];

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
    const card = el.querySelector<HTMLElement>("[data-card]");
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

  return (
    <>
      {/* Hero Image Panel (full-bleed, no padding) */}
      <section
        ref={heroSection.elementRef}
        className={`bg-black text-white w-full transition-all duration-1000 ${
          heroSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <Link href="/shop" aria-label="Shop" className={`block w-full ${isMobile ? '' : 'h-screen'}`}>
          <div className={`relative w-full ${isMobile ? '' : 'h-screen'}`}>
            {isMobile ? (
              <Image
                src={heroSrc}
                alt="Main panel"
                width={800}
                height={600}
                priority
                quality={100}
                sizes="100vw"
                className="object-contain w-full h-auto"
              />
            ) : (
              <Image
                src={heroSrc}
                alt="Main panel"
                fill
                priority
                quality={100}
                sizes="100vw"
                className="object-cover w-full h-full"
              />
            )}
          </div>
        </Link>
      </section>

      {/* Categories Panel (2x2 grid on mobile, 1x4 on desktop) */}
      <section 
        ref={categorySection.elementRef}
        className={`bg-black text-white px-6 md:px-10 pt-16 transition-all duration-1000 delay-200 ${
          categorySection.isVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
            Browse By Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {categories.map(cat => {
              const images: Record<string, string> = {
                Football: "https://i.pinimg.com/736x/7a/b1/5b/7ab15bd731a215d7be21987ce3041775.jpg",
                Streetwear: "https://i.pinimg.com/736x/e5/f0/a9/e5f0a9bf5ca69aed94b5659083121cc4.jpg",
                Anime: "https://i.pinimg.com/736x/2f/de/98/2fde98c959b414caa067d09154c8f86b.jpg",
                Korean: "https://i.pinimg.com/736x/2c/41/a6/2c41a6442edacaf01209de497a5c608d.jpg"
              };
              const imgSrc = images[cat] || `https://picsum.photos/seed/${encodeURIComponent(cat)}/400/600`;
              return (
                <Link
                  key={cat}
                  href={`/shop?category=${encodeURIComponent(cat)}`}
                  className="group block rounded-xl overflow-hidden"
                >
                  <div className="relative h-44 md:h-80 lg:h-96 bg-gray-900 flex items-center justify-center hover:opacity-95 transition">
                    <img
                      src={imgSrc}
                      alt={cat}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-base md:text-2xl lg:text-3xl font-bold text-white drop-shadow-lg uppercase tracking-wide text-center px-2">
                        {cat}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Top Picks Section */}
      <section 
        ref={topPicksSection.elementRef}
        className={`bg-black text-white px-6 md:px-10 pt-16 transition-all duration-1000 delay-300 ${
          topPicksSection.isVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Our Top Picks
          </h2>
          <div className="overflow-hidden">
            <div className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory lg:grid lg:grid-cols-3 lg:gap-8">
              {products.filter(p => p.TopPick).slice(0, 6).map((p) => (
                <Link
                  key={p.ID}
                  href={`/product/${encodeURIComponent(p.Description)}`}
                  className="flex-none w-[280px] md:w-[calc(50%-12px)] lg:w-auto text-white flex flex-col items-center snap-center px-2"
                >
                    <div className="aspect-square border border-gray-600 rounded mb-3 overflow-hidden w-full max-w-xs">
                    <img
                      src={p.ImageUrl1}
                      alt={p.Description}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="truncate text-white text-lg mb-1 w-full text-center">{p.Description}</div>
                  <div className="mt-1 text-center">
                    {p.OriginalPrice && (
                      <span className="line-through text-gray-400 mr-2">₹{p.OriginalPrice}</span>
                    )}
                    <span className="text-yellow-400 font-semibold">₹{p.Price}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-black text-white relative">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10">
          Customer Reviews
        </h2>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
          {/* LEFT BUTTON (always rendered, disabled when can't scroll) */}
          <button
            onClick={() => canScrollLeft && scrollByOne("left")}
            disabled={!canScrollLeft}
            className={`absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white text-black p-3 rounded-full shadow ${!canScrollLeft ? 'opacity-40 cursor-not-allowed' : ''}`}
            aria-label="Scroll reviews left"
          >
            ‹
          </button>

          {/* RIGHT BUTTON (always rendered, disabled when can't scroll) */}
          <button
            onClick={() => canScrollRight && scrollByOne("right")}
            disabled={!canScrollRight}
            className={`absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white text-black p-3 rounded-full shadow ${!canScrollRight ? 'opacity-40 cursor-not-allowed' : ''}`}
            aria-label="Scroll reviews right"
          >
            ›
          </button>

          <div
            ref={reviewsRef}
            className="flex gap-6 overflow-x-auto px-2 scrollbar-hide scroll-smooth py-2"
          >
            {textReviews.map((r, i) => (
              <div
                key={i}
                data-card
                className="flex-shrink-0 w-[85%] sm:w-[46%] lg:w-[23%]"
              >
                <div className="bg-gray-900 border border-gray-700 rounded-xl p-5 min-h-[160px] h-full">
                  <div className="text-sm text-gray-300 font-medium">{r.email}</div>
                  <div className="my-2 border-t border-gray-800" />
                  <div className="text-sm text-gray-200 leading-relaxed mt-3">{r.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inventory Button - Only visible to admins */}
      {!loading && !adminLoading && isAdmin && (
        <Link
          href="/inventory"
          className="fixed right-6 bottom-6 z-40 rounded-full bg-white text-black px-6 py-3 shadow-2xl hover:bg-gray-200 font-semibold transition-colors"
        >
          Inventory
        </Link>
      )}
    </>
  );
}
