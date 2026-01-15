"use client";

import { useEffect, useState, Suspense } from "react";
import Image from "next/image";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/firebase";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";

type Product = {
  ID: number;
  Description: string;
  ImageUrl1: string;
  Price: number;
  Product: string;
  position?: number;
};

function ShopContent() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string | null>(null);
  const [sort, setSort] = useState<string>("relevance");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [showFilterPopover, setShowFilterPopover] = useState(false);
  const [page, setPage] = useState(0);
  const params = useSearchParams();
  const search = params.get("search")?.toLowerCase() || "";
  const [searchInput, setSearchInput] = useState(search);
  const [userEditedSearch, setUserEditedSearch] = useState(false);
  // activeSearch prefers the live input (typing). If the user has edited the input
  // we do not fall back to the URL `search` param when the input is empty.
  const activeSearch = (searchInput && searchInput.trim() !== "")
    ? searchInput.toLowerCase()
    : (!userEditedSearch ? search : "");

  const formatCurrency = (n: number) => {
    try {
      return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
    } catch (e) {
      return `₹${n}`;
    }
  };

  useEffect(() => {
    const fetchProducts = async () => {
      if (!db) {
        setLoading(false);
        return;
      }
      const snap = await getDocs(collection(db!, "inventory"));
      setProducts(snap.docs.map(d => d.data() as Product));
      setLoading(false);
    };
    fetchProducts();
  }, []);

  // reset page when filters/search/sort change
  useEffect(() => {
    setPage(0);
  }, [filter, searchInput, search, sort]);

  // Auto-set filter to "Relevant" when search query is present from URL.
  // If the user has already edited the search input, prefer their input instead.
  useEffect(() => {
    if (search && !userEditedSearch) {
      setFilter("Relevant");
      setSearchInput(search);
      setUserEditedSearch(false);
    }
  }, [search, userEditedSearch]);

  // When user types in the search input, show Relevant results immediately.
  // If the user cleared the input (and they edited it), clear the Relevant filter.
  useEffect(() => {
    if (searchInput && searchInput.trim() !== "") {
      setFilter("Relevant");
    } else if (userEditedSearch && (!searchInput || searchInput.trim() === "")) {
      setFilter(null);
    }
  }, [searchInput, userEditedSearch]);

  // Persist last applied filter so product -> back can restore it
  useEffect(() => {
    try {
      if (filter) {
        sessionStorage.setItem("lastShopFilter", filter);
      } else {
        sessionStorage.removeItem("lastShopFilter");
      }
    } catch (e) {
      // ignore storage errors
    }
  }, [filter]);

  // when arriving with ?category=..., apply it
  useEffect(() => {
    try {
      const cat = params.get("category");
      if (cat) setFilter(cat);
    } catch (e) {
      // ignore
    }
  }, [params]);

  const filtered = products.filter(p => {
    // If "Relevant" filter is selected, only show search results
    if (filter === "Relevant") {
      if (activeSearch && !p.Description.toLowerCase().includes(activeSearch)) return false;
      return true;
    }

    // If a specific category is selected, only show that category (ignore search)
    if (filter && filter !== "Relevant") {
      // Show both Streetwear and Basketball products when Streetwear filter is selected
      if (filter === "Streetwear") {
        return p.Product === "Streetwear" || p.Product === "Basketball";
      }
      return p.Product === filter;
    }

    // No filter selected (All Categories) - show all products (ignore search)
    return true;
  });

  const sorted = (() => {
    const s = [...filtered];
    if (sort === "price-asc") return s.sort((a, b) => (a.Price ?? 0) - (b.Price ?? 0));
    if (sort === "price-desc") return s.sort((a, b) => (b.Price ?? 0) - (a.Price ?? 0));
    // Sort by position (relevance) - items without position go to the end
    return s.sort((a, b) => (a.position ?? 9999) - (b.position ?? 9999));
  })();

  const pageSize = 20;
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const paginated = sorted.slice(page * pageSize, (page + 1) * pageSize);

  const defaultCategories = ["Football", "Streetwear", "Anime", "Korean"];
  // Exclude Basketball from filters - it's shown under Streetwear
  const categories = Array.from(new Set([...defaultCategories, ...products.map(p => p.Product)])).filter(c => c !== "Basketball");

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="flex justify-center pt-16 px-4">
          <Image
            src="/Loading(1).png"
            alt="Loading shop"
            width={400}
            height={400}
            className="w-64 h-64 md:w-80 md:h-80 object-contain"
            priority
          />
        </div>
      </div>
    );
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      window.location.href = `/shop?search=${encodeURIComponent(searchInput.trim())}`;
    } else {
      window.location.href = '/shop';
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <main className="px-4 pt-2 pb-8 max-w-6xl mx-auto">
        {/* Search Bar */}
        <div className="mb-6 max-w-2xl mx-auto">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => { setUserEditedSearch(true); setSearchInput(e.target.value); }}
              placeholder="Search for products..."
              className="w-full px-4 py-3 text-base border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-black placeholder-gray-500"
            />
            <button
              type="submit"
              className="absolute right-3 top-3 text-gray-400 hover:text-blue-500"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                />
              </svg>
            </button>
          </form>
        </div>
        {/* Mobile floating filter button (hidden on desktop) */}
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-[9999] md:hidden">
          <button
            onClick={() => setShowFilterPopover((s) => !s)}
            aria-expanded={showFilterPopover}
            aria-controls="filter-popover"
            className="flex items-center gap-1 bg-yellow-400 text-black px-3 py-2 rounded-full shadow-lg hover:opacity-95 cursor-pointer ring-4 ring-yellow-300 sm:bg-black sm:text-white sm:ring-0 sm:px-4 sm:py-2 border-black/10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5">
              <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M10 12h4M6 18h12" />
            </svg>
            <span className="text-sm">Filter</span>
          </button>

          {showFilterPopover && (
            <div id="filter-popover" className="absolute bottom-16 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg p-4 w-[90vw] sm:w-72 z-[9999]">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-semibold">Filters</div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => { setFilter(null); setSort("relevance"); }}
                      className="text-sm bg-gray-100 text-gray-800 px-2 py-1 rounded cursor-pointer hover:bg-gray-200"
                    >
                      Reset
                    </button>
                    <button onClick={() => setShowFilterPopover(false)} className="text-gray-500 text-sm cursor-pointer">Close</button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <button
                      onClick={() => setCategoryOpen(c => !c)}
                      className="w-full flex items-center justify-between text-sm text-gray-800 font-medium"
                      aria-expanded={categoryOpen}
                    >
                      <span className="flex items-baseline gap-2">
                        <span>Category</span>
                        <span className="text-xs text-gray-500">{filter ?? "All Categories"}</span>
                      </span>
                      <svg className={`w-4 h-4 transform ${categoryOpen ? "rotate-180" : "rotate-0"}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                      </svg>
                    </button>

                    {categoryOpen && (
                      <div className="mt-2 bg-gray-50 border border-gray-100 rounded-md p-2 max-h-48 overflow-auto">
                        {search && (
                          <button
                            onClick={() => { setFilter("Relevant"); setCategoryOpen(false); }}
                            className={`w-full text-left px-2 py-1 rounded-md text-sm ${filter === "Relevant" ? "bg-black text-white" : "text-gray-800 hover:bg-gray-100"}`}
                          >
                            Relevant
                          </button>
                        )}
                        <button
                          onClick={() => { setFilter(null); setCategoryOpen(false); }}
                          className={`w-full text-left px-2 py-1 rounded-md text-sm ${filter === null ? "bg-black text-white" : "text-gray-800 hover:bg-gray-100"} ${search ? "mt-1" : ""}`}
                        >
                          All Categories
                        </button>
                        {categories.map(c => (
                          <button
                            key={c}
                            onClick={() => { setFilter(c); setCategoryOpen(false); }}
                            className={`w-full text-left px-2 py-1 mt-1 rounded-md text-sm ${filter === c ? "bg-black text-white" : "text-gray-800 hover:bg-gray-100"}`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <button
                      onClick={() => setSortOpen(s => !s)}
                      className="w-full flex items-center justify-between text-sm text-gray-800 font-medium"
                      aria-expanded={sortOpen}
                    >
                      <span className="flex items-baseline gap-2">
                        <span>Sort</span>
                        <span className="text-xs text-gray-500">{sort === "price-asc" ? "Price: Low to High" : sort === "price-desc" ? "Price: High to Low" : "Relevance"}</span>
                      </span>
                      <svg className={`w-4 h-4 transform ${sortOpen ? "rotate-180" : "rotate-0"}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                      </svg>
                    </button>

                    {sortOpen && (
                      <div className="mt-2 bg-gray-50 border border-gray-100 rounded-md p-2">
                        <button
                          onClick={() => { setSort("relevance"); setSortOpen(false); }}
                          className={`w-full text-left px-2 py-1 rounded-md text-sm ${sort === "relevance" ? "bg-black text-white" : "text-gray-800 hover:bg-gray-100"}`}
                        >
                          Relevance
                        </button>

                        <button
                          onClick={() => { setSort("price-asc"); setSortOpen(false); }}
                          className={`w-full text-left px-2 py-1 mt-1 rounded-md text-sm ${sort === "price-asc" ? "bg-black text-white" : "text-gray-800 hover:bg-gray-100"}`}
                        >
                          Price: Low to High
                        </button>

                        <button
                          onClick={() => { setSort("price-desc"); setSortOpen(false); }}
                          className={`w-full text-left px-2 py-1 mt-1 rounded-md text-sm ${sort === "price-desc" ? "bg-black text-white" : "text-gray-800 hover:bg-gray-100"}`}
                        >
                          Price: High to Low
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

        {/* Desktop filter toolbar (top-left) */}
        <div className="hidden md:flex items-center gap-4 mb-6">
          <div className="text-sm text-gray-500">Filters:</div>

          {/* Category dropdown */}
          <div className="relative">
            <button
              onClick={() => setCategoryOpen((c) => !c)}
              className="flex items-center gap-2 text-sm bg-gray-100 text-gray-800 px-3 py-2 rounded-full hover:bg-gray-200 cursor-pointer"
              aria-expanded={categoryOpen}
            >
              <span>Category</span>
              <span className="text-xs text-gray-500 max-w-[160px] truncate">
                {filter ?? "All Categories"}
              </span>
              <svg
                className={`w-4 h-4 transform ${categoryOpen ? "rotate-180" : "rotate-0"}`}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 9l6 6 6-6"
                />
              </svg>
            </button>

            {categoryOpen && (
              <div className="absolute mt-2 left-0 bg-white border border-gray-100 rounded-md shadow-lg p-2 w-56 max-h-56 overflow-auto z-30">
                {search && (
                  <button
                    onClick={() => {
                      setFilter("Relevant");
                      setCategoryOpen(false);
                    }}
                    className={`w-full text-left px-2 py-1 rounded-md text-sm ${
                      filter === "Relevant"
                        ? "bg-black text-white"
                        : "text-gray-800 hover:bg-gray-100"
                    }`}
                  >
                    Relevant
                  </button>
                )}
                <button
                  onClick={() => {
                    setFilter(null);
                    setCategoryOpen(false);
                  }}
                  className={`w-full text-left px-2 py-1 rounded-md text-sm ${
                    filter === null
                      ? "bg-black text-white"
                      : "text-gray-800 hover:bg-gray-100"
                  } ${search ? "mt-1" : ""}`}
                >
                  All Categories
                </button>
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      setFilter(c);
                      setCategoryOpen(false);
                    }}
                    className={`w-full text-left px-2 py-1 mt-1 rounded-md text-sm ${
                      filter === c
                        ? "bg-black text-white"
                        : "text-gray-800 hover:bg-gray-100"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sort dropdown */}
          <div className="relative">
            <button
              onClick={() => setSortOpen((s) => !s)}
              className="flex items-center gap-2 text-sm bg-gray-100 text-gray-800 px-3 py-2 rounded-full hover:bg-gray-200 cursor-pointer"
              aria-expanded={sortOpen}
            >
              <span>Sort</span>
              <span className="text-xs text-gray-500">
                {sort === "price-asc"
                  ? "Price: Low to High"
                  : sort === "price-desc"
                  ? "Price: High to Low"
                  : "Relevance"}
              </span>
              <svg
                className={`w-4 h-4 transform ${sortOpen ? "rotate-180" : "rotate-0"}`}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 9l6 6 6-6"
                />
              </svg>
            </button>

            {sortOpen && (
              <div className="absolute mt-2 left-0 bg-white border border-gray-100 rounded-md shadow-lg p-2 w-56 z-30">
                <button
                  onClick={() => {
                    setSort("relevance");
                    setSortOpen(false);
                  }}
                  className={`w-full text-left px-2 py-1 rounded-md text-sm ${
                    sort === "relevance"
                      ? "bg-black text-white"
                      : "text-gray-800 hover:bg-gray-100"
                  }`}
                >
                  Relevance
                </button>
                <button
                  onClick={() => {
                    setSort("price-asc");
                    setSortOpen(false);
                  }}
                  className={`w-full text-left px-2 py-1 mt-1 rounded-md text-sm ${
                    sort === "price-asc"
                      ? "bg-black text-white"
                      : "text-gray-800 hover:bg-gray-100"
                  }`}
                >
                  Price: Low to High
                </button>
                <button
                  onClick={() => {
                    setSort("price-desc");
                    setSortOpen(false);
                  }}
                  className={`w-full text-left px-2 py-1 mt-1 rounded-md text-sm ${
                    sort === "price-desc"
                      ? "bg-black text-white"
                      : "text-gray-800 hover:bg-gray-100"
                  }`}
                >
                  Price: High to Low
                </button>
              </div>
            )}
          </div>

          {/* Reset button */}
          <button
            onClick={() => {
              setFilter(null);
              setSort("relevance");
            }}
            className="ml-2 text-sm text-gray-600 hover:text-black underline-offset-4 hover:underline"
          >
            Reset
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {paginated.map(p => {
            const oldPrice = (p as any).OldPrice ?? (p as any).MSRP ?? null;
            const soldOut = !!(p as any).SoldOut;
            const savePct = oldPrice && oldPrice > p.Price ? Math.round(((oldPrice - p.Price) / oldPrice) * 100) : null;
            return (
            <Link key={p.ID} href={`/product/${encodeURIComponent(p.Description)}`} className="block relative p-0 font-light hover:shadow-sm transition-colors hover:-translate-y-0.5 cursor-pointer overflow-hidden">
              {soldOut && (<span className="absolute top-3 left-3 bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">Sold out</span>)}
              {savePct && !soldOut && (<span className="absolute top-3 left-3 bg-black text-white text-xs font-semibold px-3 py-1 rounded-full">Save {savePct}%</span>)}
                <div className="w-full overflow-hidden h-40 md:aspect-square md:h-auto">
                <img src={p.ImageUrl1} alt={p.Description} className="w-full h-full object-contain" />
              </div>

              <div className="py-2 px-1">
                <h3 className="text-sm md:text-lg lg:text-xl font-semibold text-gray-900 leading-tight">{p.Description}</h3>
                <div className="mt-2 flex items-baseline gap-3">
                  <div className="text-sm md:text-lg font-light text-gray-900">{formatCurrency(p.Price)}</div>
                  {oldPrice && oldPrice > p.Price && (<div className="text-sm text-gray-500 line-through">{formatCurrency(oldPrice)}</div>)}
                </div>
              </div>
            </Link>
          )})}
        </div>

        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page <= 0}
            aria-label="Previous page"
            className={`px-4 py-2 rounded ${page <= 0 ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-black text-white hover:opacity-90'}`}
          >
            <span className="text-lg">‹</span>
          </button>

          <div className="text-sm text-gray-600">Page {page + 1} of {totalPages}</div>

          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
            aria-label="Next page"
            className={`px-4 py-2 rounded ${page >= totalPages - 1 ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-black text-white hover:opacity-90'}`}
          >
            <span className="text-lg">›</span>
          </button>
        </div>
      </main>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white">
        <div className="flex justify-center pt-16 px-4">
          <Image
            src="/Loading(1).png"
            alt="Loading shop"
            width={400}
            height={400}
            className="w-64 h-64 md:w-80 md:h-80 object-contain"
            priority
          />
        </div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}