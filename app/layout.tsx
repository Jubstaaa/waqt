import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "WAQT - Prayer Times & Islamic Guidance App",
  description:
    "Master your prayer times with Waqt. Precise prayer times, Qibla direction, digital Tasbih, full Quran, and more. Available on iOS & Android soon.",
  keywords: [
    "prayer times",
    "salah",
    "namaz",
    "qibla",
    "islamic app",
    "muslim app",
    "quran",
    "adhan",
    "tasbih",
    "dhikr",
    "hijri calendar",
  ],
  authors: [{ name: "Haccoo", url: "https://haccoo.dev" }],
  openGraph: {
    title: "WAQT - Prayer Times & Islamic Guidance",
    description:
      "Your trusted companion for accurate prayer times, Qibla direction, and Islamic guidance.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "WAQT - Prayer Times & Islamic Guidance",
    description:
      "Master your prayer times with Waqt. Coming soon on iOS & Android.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} antialiased`}>
        {children}
        <Footer />
      </body>
    </html>
  );
}
