"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      showToast("Please fill out all required fields.");
      return;
    }

    setStatus("submitting");

    setTimeout(() => {
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      showToast("Thank you! Joy will get back to you within 24 hours.");

      setTimeout(() => {
        setStatus("idle");
      }, 4000);
    }, 1200);
  };

  const handleCopyEmail = () => {
    const emailAddr = "basakjoy24@gmail.com";
    navigator.clipboard.writeText(emailAddr).then(() => {
      showToast(`Email copied: ${emailAddr}`);
    });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block font-mono text-[11px] text-[#d0c6af] uppercase mb-2">
            YOUR NAME *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Alexander Vance"
            className="w-full bg-[#131313] border border-[#4d4635] px-4 py-3 text-[#e2e2e2] placeholder:text-[#99907b] focus:outline-none focus:border-[#ffdf81] transition-colors"
          />
        </div>

        <div>
          <label className="block font-mono text-[11px] text-[#d0c6af] uppercase mb-2">
            YOUR EMAIL ADDRESS *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g. alexander@company.com"
            className="w-full bg-[#131313] border border-[#4d4635] px-4 py-3 text-[#e2e2e2] placeholder:text-[#99907b] focus:outline-none focus:border-[#ffdf81] transition-colors"
          />
        </div>

        <div>
          <label className="block font-mono text-[11px] text-[#d0c6af] uppercase mb-2">
            PROJECT SCOPE & GOALS *
          </label>
          <textarea
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe your product requirements, architecture needs, or timeline..."
            className="w-full bg-[#131313] border border-[#4d4635] px-4 py-3 text-[#e2e2e2] placeholder:text-[#99907b] focus:outline-none focus:border-[#ffdf81] transition-colors"
          />
        </div>

        <div className="flex flex-col gap-4">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full border border-[#ffdf81] bg-[#ffdf81] text-[#131313] font-mono text-xs py-4 uppercase tracking-widest font-bold hover:bg-[#e8c245] transition-all flex justify-center items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {status === "submitting" ? (
              <>
                SENDING...{" "}
                <span className="material-symbols-outlined text-sm animate-spin">
                  sync
                </span>
              </>
            ) : status === "success" ? (
              <>
                MESSAGE TRANSMITTED!{" "}
                <span className="material-symbols-outlined text-sm">check</span>
              </>
            ) : (
              <>
                TRANSMIT MESSAGE{" "}
                <span className="material-symbols-outlined text-sm">send</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="text-xs font-mono text-[#ffdf81] hover:underline text-center uppercase tracking-widest cursor-pointer"
          >
            [ OR COPY DIRECT EMAIL: BASAKJOY24@GMAIL.COM ]
          </button>
        </div>
      </form>

      {/* Toast popup */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-[110] bg-[#353535] border border-[#ffdf81] text-[#e2e2e2] px-6 py-4 shadow-2xl font-mono text-[11px] uppercase tracking-widest flex items-center gap-3">
          <span className="material-symbols-outlined text-[#ffdf81] text-sm">
            info
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
