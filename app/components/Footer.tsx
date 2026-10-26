"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { FaEnvelope, FaTiktok, FaInstagram } from "react-icons/fa";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CDN_BASE_URL } from "@/lib/utils";

export default function Footer() {
  const searchParams = useSearchParams();
  const isEmbedded = searchParams.has("embedded");

  const currentYear = new Date().getFullYear();
  const t = useTranslations("footer");
  const tPrayerTimes = useTranslations("prayerTimes");

  if (isEmbedded) {
    return null;
  }

  return (
    <footer className="relative bg-neutral-900 border-t border-neutral-800">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg p-3">
                <Image
                  src={`${CDN_BASE_URL}/logo.png`}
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
                  href="/prayer-times"
                  className="text-neutral-300 hover:text-waqt-primary transition-colors underline decoration-transparent hover:decoration-current"
                >
                  {tPrayerTimes("nav")}
                </Link>
              </li>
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
