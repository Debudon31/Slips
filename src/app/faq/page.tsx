"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import FAQModal from "@/components/FAQModal";

export default function FAQPage() {
  const router = useRouter();

  const [askDirect, setAskDirect] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const COMMON_SUBJECT = "Website Inquiry (FAQ)";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setSent(null);

    try {
      const res = await fetch("/api/send-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, subject: COMMON_SUBJECT, email, message }),
      });

      if (res.ok) {
        setSent("Message sent — we'll get back to you soon.");
        setName("");
        setEmail("");
        setMessage("");
        setAskDirect(false);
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

  return (
    <div className="bg-white min-h-screen flex flex-col text-black">
      <main className="px-4 sm:px-6 lg:px-8 pt-12 pb-16 max-w-6xl mx-auto flex-1 space-y-10">
        <div>
          <div className="flex justify-between items-start mb-8">
            <h1 className="text-3xl md:text-4xl font-semibold">Contact & FAQ</h1>
            <button
              onClick={() => router.push("/")}
              className="font-semibold text-gray-600 hover:text-black cursor-pointer transition"
           >
              Back
            </button>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 md:gap-8 items-start">
            <div className="bg-white border border-gray-200 rounded-lg p-6 sm:col-span-1 shadow-md">
              <h2 className="text-xl font-semibold mb-4">Get in Touch</h2>
              <div className="space-y-3 text-gray-800">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5">📞</div>
                  <span className="font-medium">+91 7206212164</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5">✉️</div>
                  <span className="font-medium">refugeecamp24h@gmail.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5">🕒</div>
                  <span className="font-medium">9:30 AM – 11:00 PM IST</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6 sm:col-span-2 shadow-md">
              <h2 className="text-xl font-semibold mb-4">Ask Directly</h2>

              {sent && (
                <div className="mb-4 px-4 py-2 bg-gray-100 text-gray-900 border border-gray-300 rounded font-semibold">
                  {sent}
                </div>
              )}

              {!askDirect ? (
                <div className="text-center text-gray-700">
                  <p className="mb-4">Have a specific question? Send us a message directly!</p>
                  <button
                    onClick={() => setAskDirect(true)}
                    className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition shadow-md cursor-pointer border border-gray-300"
                  >
                    Send Message
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Name</label>
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full border border-gray-300 bg-white text-black px-3 py-2 rounded focus:border-black focus:outline-none transition"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                      <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        className="w-full border border-gray-300 bg-white text-black px-3 py-2 rounded focus:border-black focus:outline-none transition"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full border border-gray-300 bg-white text-black px-3 py-2 rounded focus:border-black focus:outline-none transition"
                      rows={4}
                      required
                    />
                  </div>

                  <div className="flex gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => setAskDirect(false)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-100 cursor-pointer transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={sending}
                      className="px-4 py-2 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 shadow-md cursor-pointer border border-yellow-500 transition disabled:opacity-50"
                    >
                      {sending ? "Sending..." : "Send Message"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* FAQ section below the contact box (no outer box, inner FAQ is styled) */}
        <FAQModal asPage open={true} onClose={() => router.push("/")} />
      </main>
    </div>
  );
}
