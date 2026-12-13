"use client";

import { useEffect, useState } from "react";

/**
 * 追従する予約ボタン（スマホは縦書きの細いボタン、PCは横長のボタン）。
 * heroId の要素（ファーストビュー）が画面に見えている間は隠す。
 */
export default function FloatingApplyButton({ heroId }: { heroId: string }) {
  // 最初はファーストビューから表示が始まるので、隠した状態から始める
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      setHeroVisible(entry.isIntersecting);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [heroId]);

  return (
    <a
      href="#apply"
      aria-hidden={heroVisible}
      tabIndex={heroVisible ? -1 : undefined}
      className={`fixed right-3 bottom-5 z-50 flex items-center gap-2 rounded-full bg-rose px-3 py-5 font-heading text-base font-bold tracking-widest text-white shadow-xl shadow-rose/40 ring-4 ring-white/80 transition duration-300 [writing-mode:vertical-rl] hover:bg-rose-dark md:right-8 md:bottom-8 md:px-8 md:py-4 md:text-lg md:tracking-normal md:[writing-mode:horizontal-tb] ${
        heroVisible
          ? "pointer-events-none translate-y-4 opacity-0"
          : "opacity-100 motion-safe:hover:-translate-y-0.5"
      }`}
    >
      体験を申し込む
      <span aria-hidden className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-sm text-rose">
        ›
      </span>
    </a>
  );
}
