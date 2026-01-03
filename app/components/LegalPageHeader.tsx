import Link from "next/link";
import Image from "next/image";
import { FaArrowLeft } from "react-icons/fa";
import { getLocale, getTranslations } from "next-intl/server";

interface LegalPageHeaderProps {
  title: string;
  namespace: "privacy" | "terms" | "support";
}

export default async function LegalPageHeader({
  title,
  namespace,
}: LegalPageHeaderProps) {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace });

  return (
    <div className="bg-background py-16">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-foreground-secondary hover:text-waqt-primary transition-colors mb-8 group"
          >
            <FaArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>{t("backToHome")}</span>
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 bg-surface rounded-3xl flex items-center justify-center p-3 shadow-xl">
              <Image
                src="/logo.png"
                alt="WAQT Logo"
                width={64}
                height={64}
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-foreground">
              {title}
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
}
