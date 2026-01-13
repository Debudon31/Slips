"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { trackCustomEvent } from "@/utils/metaPixel";

export default function RefundPolicyPage() {
  const router = useRouter();

  useEffect(() => {
    // Track Refund Policy page view
    trackCustomEvent('ViewRefundPolicy', {
      page_name: 'Refund Policy',
      content_category: 'policy'
    });
  }, []);

  return (
    <div className="px-4 py-10 md:px-10 md:py-14 text-black flex justify-center">
      <div className="w-full max-w-4xl bg-white/95 border border-pink-100 rounded-2xl shadow-sm p-6 md:p-10 space-y-8">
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
              Return &amp; Refund Policy
            </h1>
            <p className="mt-2 text-sm md:text-base text-gray-700 max-w-2xl">
              We want you to have a great experience with Otaku Ballerz. Please read
              the guidelines below carefully regarding returns and refunds.
            </p>
          </div>
        </header>

        {/* Eligibility */}
        <section className="space-y-2">
          <h2 className="text-xl md:text-2xl font-semibold">
            Return &amp; Refund Eligibility
          </h2>
          <ul className="list-disc pl-5 text-sm md:text-base text-gray-800 space-y-1">
            <li>
              Returns or refunds are provided{" "}
              <span className="font-semibold">
                only for products that are damaged, defective, or incorrect
              </span>{" "}
              at the time of delivery.
            </li>
            <li>
              We do <span className="font-semibold">not accept returns or refunds</span>{" "}
              for reasons such as size issues, change of mind or color preference.
            </li>
          </ul>
          <p className="text-xs md:text-sm text-gray-600 mt-1">
            All products are made to order, so please ensure your order details are
            correct before placing the order.
          </p>
        </section>

        {/* How to Request */}
        <section className="space-y-2">
  <h2 className="text-xl md:text-2xl font-semibold">
    How to Request a Return or Refund
  </h2>

  <p className="text-sm md:text-base text-gray-800 leading-relaxed">
    If you receive a damaged, defective, or incorrect product, please begin by
    clicking the <span className="font-semibold">Contact &amp; Support</span> button below.
  </p>

  <ul className="list-decimal pl-5 text-sm md:text-base text-gray-800 space-y-1">
    <li>
      Send a message with your <span className="font-semibold">Order ID</span> and a brief
      description of the issue.
    </li>
    <li>
      Our customer support team will review your message and respond within
      <span className="font-semibold"> 24 hours</span>.
    </li>
    <li>
      Once connected with our support team, you will be guided on how and where to
      share the required images or videos of the product and packaging.
    </li>
  </ul>

  <p className="text-xs md:text-sm text-gray-600 mt-1">
    Requests raised without valid order details or outside the allowed time frame
    may not be eligible for return or refund.
  </p>
</section>


        {/* Refund Method */}
        <section className="space-y-2">
          <h2 className="text-xl md:text-2xl font-semibold">Refund Method</h2>
          <ul className="list-disc pl-5 text-sm md:text-base text-gray-800 space-y-1">
            <li>
              Approved refunds are processed to the{" "}
              <span className="font-semibold">original payment method</span>.
            </li>
            <li>
              Refunds or replacements are initiated only after the issue has been
              verified by our team.
            </li>
            <li>
              Processing time is typically{" "}
              <span className="font-semibold">5–10 business days</span> after approval.
            </li>
          </ul>
        </section>

        {/* Help */}
        <section className="pt-2 border-t border-pink-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm md:text-base text-gray-800">
          <p>
            If you have any questions regarding returns or refunds, our support team
            is here to help.
          </p>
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
