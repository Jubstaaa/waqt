import * as React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-linear-to-br from-teal-300 via-emerald-400 to-emerald-600" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 py-12 text-center max-w-2xl mx-auto">
        {/* Logo Icon */}
        <div className="mb-8 w-40 h-40 relative">
          <div className="absolute inset-0 bg-white rounded-3xl flex items-center justify-center shadow-2xl p-3">
            <Image
              src="/logo.png"
              alt="WAQT Logo"
              width={128}
              height={128}
              priority
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* App Name */}
        <h1 className="text-6xl md:text-7xl font-bold text-white mb-4 tracking-tight">
          WAQT
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-white/90 mb-2 font-light">
          Prayer Times & Islamic Guidance
        </p>

        {/* Coming Soon Badge */}
        <div className="mt-8 mb-12">
          <span className="inline-block px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-full text-lg font-medium border border-white/30">
            Coming Soon
          </span>
        </div>

        {/* Description */}
        <p className="text-lg text-white/80 mb-12 max-w-md leading-relaxed">
          Your trusted companion for accurate prayer times, Qibla direction, and
          Islamic guidance. We&apos;re working hard to bring you the best
          experience.
        </p>

        {/* Footer Links */}
        <div className="mt-16 pt-8 border-t border-white/20 w-full">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/70 text-sm">
            <Link
              href="/terms"
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Terms & Conditions
            </Link>
            <span className="hidden sm:inline">•</span>
            <Link
              href="/privacy"
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>
            <span className="hidden sm:inline">•</span>
            <span className="text-white/60">
              © 2025{" "}
              <Link href="https://haccoo.dev" target="_blank">
                Haccoo
              </Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
