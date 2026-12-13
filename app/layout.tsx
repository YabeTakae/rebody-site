import type { Metadata } from "next";
import { Noto_Sans_JP, Zen_Maru_Gothic } from "next/font/google";
import "./globals.css";

// 見出し用（可変フォントではないため weight 指定が必要）
const zenMaru = Zen_Maru_Gothic({
  variable: "--font-zen-maru",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

// 本文用（可変フォント）
const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Re:Body｜女性専用パーソナルジム",
  description:
    "運動初心者の女性のためのパーソナルジム Re:Body。完全マンツーマン・完全予約制で、自分のペースで無理なく続けられます。無料カウンセリング付きの体験トレーニング受付中。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${zenMaru.variable} ${notoSansJp.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
