"use client";

import * as React from "react";
import { useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { FaEnvelope, FaTiktok, FaInstagram } from "react-icons/fa";
import { useTranslations } from "next-intl";
import { subscribeUser } from "@/app/actions";
import { Link } from "@/i18n/navigation";

export default function Footer() {
  const searchParams = useSearchParams();
  const isEmbedded = searchParams.has("embedded");



  const currentYear = new Date().getFullYear();
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const t = useTranslations("footer");

  const handleSubmit = async (formData: FormData) => {
    setMessage(null);

    startTransition(async () => {
      const result = await subscribeUser(formData);

      if (result.success) {
        setMessage({ type: "success", text: t("newsletter.successMessage") });
        // Reset form
        const form = document.getElementById(
          "subscribe-form"
        ) as HTMLFormElement;
        form?.reset();
      } else {
        setMessage({
          type: "error",
          text: result.error || t("newsletter.errorMessage"),
        });
      }

      // Clear message after 5 seconds
      setTimeout(() => setMessage(null), 5000);
    });
  };

  if (isEmbedded) {
    return null;
  }

  return (
    <footer className="relative bg-neutral-900 border-t border-neutral-800">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg p-3">
                <Image
                  src="/logo.png"
                  alt="WAQT"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-3xl font-black text-white">WAQT</div>
            </div>
            <p className="text-neutral-300 leading-relaxed mb-6 max-w-md">
              {t("description")}
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://www.tiktok.com/@haccoo.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-neutral-800 hover:bg-waqt-primary rounded-xl flex items-center justify-center text-neutral-400 hover:text-white transition-all"
                aria-label="TikTok"
              >
                <FaTiktok className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/haccoo.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-neutral-800 hover:bg-waqt-primary rounded-xl flex items-center justify-center text-neutral-400 hover:text-white transition-all"
                aria-label="Instagram"
              >
                <FaInstagram className="w-5 h-5" />
              </a>
              {/* <a
                href="#"
                className="w-12 h-12 bg-neutral-800 hover:bg-waqt-primary rounded-xl flex items-center justify-center text-neutral-400 hover:text-white transition-all"
                aria-label="Facebook"
              >
                <FaFacebook className="w-5 h-5" />
              </a> */}
              <a
                href="mailto:info@haccoo.dev"
                className="w-12 h-12 bg-neutral-800 hover:bg-waqt-primary rounded-xl flex items-center justify-center text-neutral-400 hover:text-white transition-all"
                aria-label="Email"
              >
                <FaEnvelope className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">
              {t("quickLinks.title")}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/support"
                  className="text-neutral-300 hover:text-waqt-primary transition-colors underline decoration-transparent hover:decoration-current"
                >
                  {t("quickLinks.support")}
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-neutral-300 hover:text-waqt-primary transition-colors underline decoration-transparent hover:decoration-current"
                >
                  {t("quickLinks.privacy")}
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-neutral-300 hover:text-waqt-primary transition-colors underline decoration-transparent hover:decoration-current"
                >
                  {t("quickLinks.terms")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">
              {t("newsletter.title")}
            </h3>
            <p className="text-neutral-300 mb-4">
              {t("newsletter.description")}
            </p>
            <form
              id="subscribe-form"
              action={handleSubmit}
              className="flex flex-col gap-3"
            >
              <input
                type="email"
                name="email"
                placeholder={t("newsletter.placeholder")}
                required
                disabled={isPending}
                className="px-4 py-3 bg-neutral-800 border border-neutral-700 text-white rounded-xl focus:outline-none focus:border-waqt-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <button
                type="submit"
                disabled={isPending}
                className="px-6 py-3 bg-waqt-primary hover:bg-waqt-green-accent text-neutral-900 font-bold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPending
                  ? t("newsletter.subscribing")
                  : t("newsletter.submit")}
              </button>

              {/* Message */}
              {message && (
                <div
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${message.type === "success"
                    ? "bg-waqt-primary/20 text-waqt-primary border border-waqt-primary/30"
                    : "bg-red-500/20 text-red-400 border border-red-500/30"
                    }`}
                >
                  {message.text}
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-neutral-300 text-sm">
              {t("copyright", { year: currentYear })}{" "}
              <Link
                href="https://haccoo.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-waqt-primary hover:text-waqt-green-accent underline"
              >
                Haccoo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
