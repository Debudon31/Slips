"use client";

import { useState } from "react";
import { trackLead } from "@/utils/metaPixel";

type Props = {
  open: boolean;
  onClose: () => void;
  asPage?: boolean;
};

const FAQ_ITEMS = [
  {
    q: "What is the material of the clothing?",
    a: "Most of the products are made from 100% organic cotton for comfort and sustainability. But some items may include blends for durability.",
  },
  {
    q: "Are the prints on the clothing durable?",
    a: "Yes, we use high-quality printing techniques to ensure that the designs last through multiple washes without fading or cracking. Don't worry washing or rubbing won't make the print go off.",
  },
  {
    q: "Is my order eligible for a discount?",
    a: "We do offer discounts during special promotions and sales events. Follow otakuballerz_ on instagram to stay updated on the latest offers.",
  },
  {
    q: "What are the available sizes?",
    a: "We offer sizes S, M, L, and XL. Check each product page for exact measurements. Also do check the size chart before placing order.",
  },
  {
    q: "What is the return policy?",
    a: "Scroll down to bottom of page and check our Return Policy page for detailed information on returns and exchanges.",
  },
  {
    q: "How long does shipping take?",
    a: "When you place an order, you get a tracking ID, please use it to track your order. Domestic shipping usually takes 5-7 business days.",
  },
  
];

export default function FAQModal({ open, onClose, asPage }: Props) {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [askDirect, setAskDirect] = useState(false);

  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<string | null>(null);

  if (!open) return null;

  const toggle = (i: number) => setExpanded(expanded === i ? null : i);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setSent(null);

    try {
      const res = await fetch("/api/send-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, subject, email, message }),
      });

      if (res.ok) {
        // Track Lead event with Meta Pixel
        trackLead({
          content_name: 'FAQ Modal Contact Form',
          content_category: 'contact'
        });
        
        setSent("Message sent — we'll get back to you soon.");
        setName("");
        setSubject("");
        setEmail("");
        setMessage("");
        setAskDirect(false);
        // clear success message after a short delay
        setTimeout(() => setSent(null), 4000);
      } else {
        const json = await res.json();
        setSent(json?.error || "Failed to send message.");
      }
    } catch (err: any) {
      setSent(err?.message || "Failed to send message.");
    } finally {
      setSending(false);
    }
  };

  if (asPage) {
    return (
      <div className="px-0 sm:px-4 py-0 sm:py-6 max-w-4xl mx-auto font-light">
        <div className="relative bg-white border border-gray-200 rounded-lg p-4 sm:p-6 md:p-8 shadow-lg text-black">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl md:text-3xl font-semibold text-black">FAQ</h2>
            <button onClick={onClose} className="font-semibold text-gray-600 hover:text-black cursor-pointer">Back</button>
          </div>
          <div className="space-y-3">
            {FAQ_ITEMS.map((it, i) => (
              <div key={i} className="border border-gray-200 rounded-lg bg-white overflow-hidden">
                <button
                  onClick={() => toggle(i)}
                  className="w-full text-left px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center text-black hover:bg-gray-50 transition transform active:scale-[0.995] cursor-pointer"
                >
                  <span className="font-semibold">{i + 1}. {it.q}</span>
                  <span className="text-lg text-gray-400">{expanded === i ? '−' : '+'}</span>
                </button>
                {expanded === i && (
                  <div className="px-4 sm:px-6 pb-4 pt-0 text-sm text-gray-700 bg-white">
                    {it.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <div className="relative w-[90%] max-w-xl bg-white border border-gray-200 rounded-lg p-6 shadow-lg text-black">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-black">FAQ</h2>
          <button onClick={onClose} className="font-bold text-gray-500 hover:text-black cursor-pointer transition">✕</button>
        </div>

        {sent && (
          <div className="mb-4 px-4 py-2 bg-gray-100 text-gray-900 rounded font-semibold border border-gray-300">{sent}</div>
        )}

        {!askDirect ? (
          <div>
            <div className="space-y-3">
              {FAQ_ITEMS.map((it, i) => (
                <div key={i} className="border border-gray-200 rounded-lg bg-white overflow-hidden">
                  <button
                    onClick={() => toggle(i)}
                    className="w-full text-left px-6 py-4 flex justify-between items-center text-black hover:bg-gray-50 transition transform active:scale-[0.995] cursor-pointer"
                  >
                    <span className="font-semibold">{i + 1}. {it.q}</span>
                    <span className="text-lg text-gray-400">{expanded === i ? '−' : '+'}</span>
                  </button>
                  {expanded === i && (
                    <div className="px-6 pb-4 pt-0 text-sm text-gray-700 bg-white">
                      {it.a}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 text-right">
              <button
                onClick={() => setAskDirect(true)}
                className="px-4 py-2 bg-white text-black font-semibold rounded hover:opacity-95 transition shadow-sm cursor-pointer"
              >
                Ask Directly
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Name</label>
              <input value={name} onChange={e => setName(e.target.value)} className="w-full border border-gray-300 bg-white text-black px-3 py-2 rounded focus:border-black focus:outline-none" required />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Subject</label>
              <input value={subject} onChange={e => setSubject(e.target.value)} className="w-full border border-gray-300 bg-white text-black px-3 py-2 rounded focus:border-black focus:outline-none" required />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
              <input value={email} onChange={e => setEmail(e.target.value)} type="email" className="w-full border border-gray-300 bg-white text-black px-3 py-2 rounded focus:border-black focus:outline-none" required />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Query</label>
              <textarea value={message} onChange={e => setMessage(e.target.value)} className="w-full border border-gray-300 bg-white text-black px-3 py-2 rounded focus:border-black focus:outline-none" rows={4} required />
            </div>

            {sent && <div className="text-sm text-gray-700">{sent}</div>}

            <div className="flex gap-2 justify-end">
              <button type="button" onClick={() => setAskDirect(false)} className="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-100 cursor-pointer transition">Back</button>
              <button type="submit" disabled={sending} className="px-4 py-2 bg-black text-white font-semibold rounded hover:bg-gray-900 shadow-sm cursor-pointer disabled:opacity-60">{sending ? 'Sending...' : 'Submit'}</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
