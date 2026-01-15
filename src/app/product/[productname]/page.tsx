"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import TextReviewCarousel from "@/components/TextReviewCarousel";
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/firebase";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useRef } from "react";
import { trackProductView, trackProductAddedToCart } from "@/utils/metaPixel";

type Product = {
  ID: number;
  Description: string;
  Product: string;
  Price: number;
  OriginalPrice?: number;
  Material?: string;
  ImageUrl1?: string;
  ImageUrl2?: string;
  ImageUrl3?: string;
};

export default function ProductPage() {
  const { productname } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const { addItem } = useCart();
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [zoomImage, setZoomImage] = useState<string | null>(null);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState("M");
  const [imageIndex, setImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [showToast, setShowToast] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const blockNextImageClick = useRef(false);

useEffect(() => {
  setIsMobile(window.innerWidth < 768);
}, []);

  // Fetch product
  useEffect(() => {
    const fetchProduct = async () => {
      if (!productname || !db) return;

      const q = query(
        collection(db!, "inventory"),
        where("Description", "==", decodeURIComponent(productname as string))
      );

      const snap = await getDocs(q);
      if (!snap.empty) {
        const productData = snap.docs[0].data() as Product;
        setProduct(productData);
        
        // Track product view with Meta Pixel
        trackProductView(
          productData.ID,
          productData.Product,
          productData.Description,
          productData.Price
        );
      }

      setLoading(false);
    };

    fetchProduct();
  }, [productname]);

  // Fetch related products
  useEffect(() => {
    if (!product || !db) return;

    const fetchRelated = async () => {
      const q = query(
        collection(db!, "inventory"),
        where("Product", "==", product.Product)
      );

      const snap = await getDocs(q);

      const others = snap.docs
        .map((d) => d.data() as Product)
        .filter((p) => p.Description !== product.Description);

      const shuffled = others.sort(() => 0.5 - Math.random());
      setRelatedProducts(shuffled.slice(0, 4));
    };

    fetchRelated();
  }, [product]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white font-bold bg-black">
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white font-bold bg-black">
        Product not found
      </div>
    );
  }

  const images = [
    product.ImageUrl1,
    product.ImageUrl2,
    product.ImageUrl3,
  ].filter(Boolean) as string[];

  // Determine size chart based on product description
  const getSizeChartImage = () => {
    const desc = product.Description.toLowerCase();
    if (desc.includes('oversized') || desc.includes('oversize')) {
      return '/image (17).png';
    }
    if (desc.includes('hoodie')) {
      return '/image (18).png';
    }
    return '/printrove-size-chart.jpg';
  };

  const nextImage = () =>
    setImageIndex((prev) => (prev + 1) % images.length);
  const prevImage = () =>
    setImageIndex((prev) => (prev - 1 + images.length) % images.length);

  const handleAddToCart = async () => {
  if (!user?.email || !db) {
    sessionStorage.setItem(
      "postAuthAction",
      JSON.stringify({
        type: "ADD_TO_CART",
        payload: {
          productId: product.ID,
          quantity,
          size: selectedSize,
        },
        redirectTo: "/cart",
      })
    );

    router.push("/sign-in");
    return;
  }

  const cartRef = collection(db!, "Cart");

  const q = query(
    cartRef,
    where("UserMail", "==", user.email),
    where("ID", "==", product.ID),
    where("Size", "==", selectedSize)
  );

  const snap = await getDocs(q);

  if (!snap.empty) {
    const docRef = snap.docs[0].ref;
    const prevQty = snap.docs[0].data().Quantity || 0;

    await updateDoc(docRef, {
      Quantity: prevQty + quantity,
      ["Added On"]: serverTimestamp(),
    });
  } else {
    await addDoc(cartRef, {
      ID: product.ID,
      Quantity: quantity,
      Size: selectedSize,
      UserMail: user.email,
      ["Added On"]: serverTimestamp(),
    });
  }

  for (let i = 0; i < quantity; i++) {
    addItem(String(product.ID));
  }

  // Track AddToCart event with Meta Pixel
  trackProductAddedToCart(
    product.ID,
    product.Product,
    product.Price,
    quantity
  );

  // Show toast notification
  setShowToast(true);
  setTimeout(() => setShowToast(false), 3000);
};


  return (
    <>
      {/* MAIN PRODUCT SECTION */}
      <div className="min-h-screen bg-white text-black px-4 sm:px-8 lg:px-12 pt-6 pb-20">
        <button
          onClick={() => {
            const lastFilter = sessionStorage.getItem("lastShopFilter");
            if (lastFilter) {
              router.push(`/shop?category=${encodeURIComponent(lastFilter)}`);
            } else {
              router.push("/shop");
            }
          }}
          className="mb-6 font-semibold hover:underline"
        >
          ← Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* IMAGE SECTION */}
          <div>
            <div 
              className="relative bg-gray-50 rounded-xl p-4 sm:p-6"
            >
              <div
                className="relative overflow-hidden rounded"
                onMouseMove={(e) => {
  if (!isZoomed || isMobile) return;
  const rect = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  setZoomPosition({ x, y });
}}
onMouseEnter={() => !isMobile && setIsZoomed(true)}
onMouseLeave={() => !isMobile && setIsZoomed(false)}
              >
                <a
                  href={images[imageIndex]}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.preventDefault()}
                >
                  <Image
                    src={images[imageIndex]}
                    alt={product.Description}
                    width={800}
                    height={800}
                    priority
                    quality={60}
                    onClick={() => {
                      if (!isMobile) return;

                      if (blockNextImageClick.current) {
                        blockNextImageClick.current = false;
                        return;
                      }

                      setZoomImage(images[imageIndex]);
                    }}
                    className="w-full h-[300px] sm:h-[420px] lg:h-[520px] object-contain cursor-zoom-in transition-transform duration-200"
                    style={
                      !isMobile && isZoomed
                        ? {
                            transform: "scale(2)",
                            transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                          }
                        : {}
                    }
                  />
                </a>
              </div>



              {images.length > 1 && (
                <>
                  <button
                    onMouseDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      prevImage();
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-black text-white px-3 py-2 rounded-full hover:bg-gray-800 active:scale-95 transition-all z-10"
                  >
                    ‹
                  </button>
                  <button
                    onMouseDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      nextImage();
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-black text-white px-3 py-2 rounded-full hover:bg-gray-800 active:scale-95 transition-all z-10"
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            {/* THUMBNAILS */}
            <div className="flex gap-3 mt-4 overflow-x-auto">
              {images.map((img, i) => (
                <a
                  key={i}
                  href={img}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.preventDefault()}
                >
                  <Image
                    src={img}
                    alt={`Product image ${i + 1}`}
                    width={96}
                    height={96}
                    quality={50}
                    onClick={() => {
                      blockNextImageClick.current = true;
                      setImageIndex(i);
                    }}

                    className={`h-20 w-20 sm:h-24 sm:w-24 object-contain rounded cursor-pointer border-2 ${
                      i === imageIndex ? "border-black" : "border-transparent"
                    }`}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* DETAILS */}
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-2">
              {product.Description}
            </h1>

            <p className="text-gray-400 mb-6">{product.Product}</p>

            <div className="flex items-center gap-3 mb-6 flex-wrap">
  {product.OriginalPrice && (
    <span className="text-gray-400 line-through text-lg sm:text-xl">
      ₹{product.OriginalPrice}
    </span>
  )}

  <span className="text-2xl sm:text-3xl font-semibold">
    ₹{product.Price}
  </span>

  {product.OriginalPrice && (
    <span className="text-green-600 font-semibold text-sm">
      {Math.round(
        ((product.OriginalPrice - product.Price) / product.OriginalPrice) * 100
      )}% OFF
    </span>
  )}
</div>


            <p className="mb-4">
              <span className="font-semibold">Material:</span>{" "}
              Cotton(DTG Print)
            </p>

            {/* QUANTITY */}
            <div className="mb-6">
              <div className="flex items-center justify-start gap-4">
                <p className="font-semibold mr-2">Quantity:</p>
                <div className="flex items-center gap-4 border rounded-full w-fit px-5 py-2">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="text-xl font-bold"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="text-xl font-bold"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* SIZE */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <p className="font-semibold">Size:</p>
                <div className="flex gap-3 flex-wrap">
                  {["S", "M", "L", "XL"].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded border font-semibold ${
                        selectedSize === size
                          ? "bg-black text-white"
                          : "border-black text-black"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setShowSizeChart(true)}
                className="mt-2 inline-flex items-center px-3 py-2 border rounded-md text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50"
              >
                View Size Chart
              </button>
            </div>
            

            <button
              onClick={handleAddToCart}
              className="w-full bg-black hover:bg-gray-800 text-white py-4 rounded-xl font-semibold mb-4"
            >
              Add to Cart
            </button>

            <button
  onClick={() => {
    if (!user?.email) {
      sessionStorage.setItem(
        "postAuthAction",
        JSON.stringify({
          type: "BUY_NOW",
          payload: {
            productId: product.ID,
            quantity,
            size: selectedSize,
          },
          redirectTo: "/checkout",
        })
      );

      router.push("/sign-in");
      return;
    }

    sessionStorage.setItem(
      "buyNowItem",
      JSON.stringify({
        productId: product.ID,
        quantity,
        size: selectedSize,
      })
    );

    router.push("/checkout");
  }}
  className="w-full bg-black hover:bg-gray-800 text-white py-4 rounded-xl font-semibold"
>
  Buy Now
</button>

          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <div className="relative z-10 bg-white text-black px-4 sm:px-8 lg:px-12 py-24">
          <h2 className="text-2xl font-semibold mb-6">Related Products</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((rp) => (
              <div
                key={rp.ID}
                onClick={() =>
                  router.push(
                    `/product/${encodeURIComponent(rp.Description)}`
                  )
                }
                className="cursor-pointer bg-gray-50 rounded-xl p-4 text-black hover:scale-105 transition"
              >
                <a
                  href={rp.ImageUrl1 || ''}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.preventDefault()}
                >
                  <Image
                    src={rp.ImageUrl1 || ''}
                    alt={rp.Description}
                    width={300}
                    height={300}
                    quality={50}
                    className="h-36 sm:h-44 lg:h-48 w-full object-contain mb-3"
                  />
                </a>
                <p className="font-semibold text-sm">{rp.Description}</p>
                <p className="font-bold mt-1">₹{rp.Price}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      {showSizeChart && (
  <div
    className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center px-4"
    onClick={() => setShowSizeChart(false)}
  >
    <div
      className="relative bg-white rounded-lg max-w-2xl w-full p-4"
      onClick={(e) => e.stopPropagation()} // prevents closing when clicking image
    >
      {/* Close button */}
      <button
        onClick={() => setShowSizeChart(false)}
        className="absolute top-3 right-3 text-black text-xl font-bold"
      >
        ✕
      </button>

      <Image
        src={getSizeChartImage()}
        alt="Size Chart"
        width={800}
        height={600}
        quality={70}
        className="w-full h-auto rounded"
      />
    </div>
  </div>
)}
{zoomImage && (
  <div
    className="fixed inset-0 z-50 bg-black flex items-center justify-center"
    onClick={() => setZoomImage(null)}
  >
    <a
      href={zoomImage}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.preventDefault()}
    >
      <Image
        src={zoomImage}
        alt="Zoomed product"
        width={1200}
        height={1200}
        quality={75}
        className="max-w-full max-h-full object-contain"
      />
    </a>
  </div>
)}


      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-black text-white px-8 py-4 rounded-full font-semibold shadow-lg animate-fade-in">
          Added To Basket
        </div>
      )}

      <TextReviewCarousel theme="light" />
    </>
  );
}
