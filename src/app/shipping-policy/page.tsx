"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { trackCustomEvent } from "@/utils/metaPixel";

export default function ShippingPolicyPage() {
  const router = useRouter();

  useEffect(() => {
    // Track Shipping Policy page view
    trackCustomEvent('ViewShippingPolicy', {
      page_name: 'Shipping Policy',
      content_category: 'policy'
    });
  }, []);

  return (
    <div className="px-4 py-10 md:px-10 md:py-14 text-black flex justify-center">
      <div className="w-full max-w-4xl bg-white/95 border border-blue-100 rounded-2xl shadow-sm p-6 md:p-10 space-y-8">
        {/* Header */}
        <header className="space-y-3">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 hover:underline cursor-pointer"
          >
            <span aria-hidden="true">←</span>
            <span>Back</span>
          </button>
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Shipping Policy
            </h1>
            <p className="mt-2 text-sm md:text-base text-gray-700 max-w-2xl">
              We aim to deliver your Otaku Ballerz orders quickly and safely across India,
              while keeping the experience smooth and transparent.
            </p>
          </div>
        </header>

        {/* Order Processing Time */}
        <section className="space-y-2">
          <h2 className="text-xl md:text-2xl font-semibold">Order Processing Time</h2>
          <p className="text-sm md:text-base text-gray-800 leading-relaxed">
            Orders are processed within{" "}
            <span className="font-semibold">24–48 business hours</span> from the
            time of order confirmation, excluding Sundays and public holidays.
          </p>
        </section>

        {/* Shipping Time */}
        <section className="space-y-2">
  <h2 className="text-xl md:text-2xl font-semibold">Shipping & Delivery Time</h2>
  <ul className="list-disc pl-5 text-sm md:text-base text-gray-800 space-y-1">
    <li>
      Most orders are delivered within{" "}
      <span className="font-semibold">5–9 business days</span> from the date of order
      confirmation.
    </li>
    <li>
      Metro cities usually receive deliveries faster, while remote locations may
      take longer.
    </li>
    <li>
      Deliveries to certain regions such as the Northeast and Jammu &amp; Kashmir
      may take up to <span className="font-semibold">9 business days</span>.
    </li>
  </ul>
  <p className="text-xs md:text-sm text-gray-600 mt-1">
    Delivery timelines are estimates and may vary based on location, courier
    partner operations, and external factors.
  </p>
</section>


        {/* Shipping Charges */}
        <section className="space-y-2">
          <h2 className="text-xl md:text-2xl font-semibold">Shipping Charges</h2>
          <p className="text-sm md:text-base text-gray-800 leading-relaxed">
            We offer{" "}
            <span className="font-semibold">
              FREE shipping across India on all orders.
            </span>
          </p>
          <p className="text-sm md:text-base text-gray-800 leading-relaxed">
            In rare cases, orders shipped to remote or special serviceable locations
            may attract additional shipping charges as per courier partner rates.
            Any such charges will be clearly communicated before order confirmation.
          </p>
        </section>

        {/* Delivery Partners */}
        <section className="space-y-2">
          <h2 className="text-xl md:text-2xl font-semibold">Delivery Partners</h2>
          <p className="text-sm md:text-base text-gray-800 leading-relaxed">
            We work with trusted third-party courier partners to deliver your orders safely
            and on time.
          </p>
          <p className="text-sm md:text-base text-gray-800 leading-relaxed">
            Courier partners are selected based on serviceability, delivery speed,
            and your location to ensure the best possible delivery experience.
          </p>
        </section>

        {/* Delivery Delays + Note */}
        <section className="space-y-3">
          <div className="space-y-2">
            <h2 className="text-xl md:text-2xl font-semibold">Delivery Delays</h2>
            <p className="text-sm md:text-base text-gray-800 leading-relaxed">
              In certain situations, deliveries may be delayed due to factors
              beyond our control, including:
            </p>
            <ul className="list-disc pl-5 text-sm md:text-base text-gray-800 space-y-1">
              <li>Festivals, holidays, or sale periods</li>
              <li>Weather disruptions or natural calamities</li>
              <li>Operational or logistics issues with courier partners</li>
              <li>Local restrictions, strikes, or unforeseen events</li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 flex items-start gap-3">
            <span className="mt-0.5 text-lg" aria-hidden="true">📌</span>
            <p className="text-xs md:text-sm text-gray-900 leading-relaxed">
              <span className="font-semibold">Note:</span> Otaku Ballerz is not
              responsible for delays caused by courier partners. However, our team
              is always here to assist you with any shipment-related queries.
            </p>
          </div>
        </section>

        {/* Help */}
        <section className="pt-2 border-t border-blue-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm md:text-base text-gray-800">
          <p>If you have any questions about shipping, feel free to reach out.</p>
          <button
            onClick={() => router.push("/faq")}
            className="px-4 py-2 rounded-md bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer transition-colors"
          >
            Contact &amp; Support
          </button>
        </section>
      </div>
    </div>
  );
}
