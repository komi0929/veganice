"use client";

import { Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { dispatchOemIntent } from "../lib/oemInteraction";

function StoreGreetingBadge() {
  const searchParams = useSearchParams();
  const store = searchParams.get("store")?.trim();
  if (!store) return null;
  return (
    <p className="bg-brand/10 text-brand mb-3 inline-block rounded-full px-3.5 py-1 text-xs font-bold">
      {store} 様 向け オリジナルアイス製造のご案内
    </p>
  );
}

const TRUST_POINTS = [
  "福岡の直営店で Google ★4.7・海外評価 HappyCow ★5.0",
  "定期ノルマなし・必要な時だけ60個／6Lから製造",
  "ご相談から最短約1か月でお届け（月末締め請求書払い）",
] as const;

export default function OemHeroSection() {
  return (
    <section className="bg-bg-white border-b border-stone-200/70 pt-6 pb-12 sm:pt-12 sm:pb-18">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-12">
          {/* 1. 見出し（スマホ最上部 ／ PC左上） */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1">
            <Suspense fallback={null}>
              <StoreGreetingBadge />
            </Suspense>
            <p className="text-brand text-xs font-bold tracking-wider">
              乳・卵・小麦・白砂糖不使用の植物性ジェラート
            </p>

            <h1 className="text-ink mt-2.5 font-serif text-[25px] leading-[1.38] font-bold tracking-tight sm:text-4xl sm:leading-[1.35] lg:text-[40px]">
              あなたの素材やロゴでつくる、
              <span className="mt-1 block">
                <span className="whitespace-nowrap">ヴィーガンアイス</span>の
                <span className="whitespace-nowrap">小ロットOEM。</span>
              </span>
            </h1>
          </div>

          {/* 2. シズル実写（スマホはH1直下 ／ PCは右カラム） */}
          <div className="lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-[#f7f3ec]">
              <Image
                src="/images/hero_craft_gelato.jpg"
                alt="果物・抹茶・ショコラなど素材の色と香りを活かしたSoyStoriesのヴィーガンアイス"
                fill
                priority
                fetchPriority="high"
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* 3. リード文・3つの安心・ボタン（PC左下 ／ スマホは実写直下） */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2">
            <p className="text-ink-light text-sm leading-[1.8] sm:text-[15px]">
              植物性とは思えない濃厚なコクと、なめらかな口どけ。フタにロゴを貼るだけの60個（開発費0円）から、専用レシピ開発まで手軽に始められます。
            </p>

            <ul className="mt-4 space-y-2">
              {TRUST_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <span
                    className="bg-brand inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span className="text-ink text-xs font-bold sm:text-sm">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact-form"
                className="bg-cta hover:bg-cta-hover inline-flex min-h-12 items-center justify-center rounded-full px-8 py-3.5 text-sm font-bold whitespace-nowrap text-white shadow-xs transition-colors sm:text-base"
              >
                無料で相談・見積りする
              </a>
              <button
                type="button"
                onClick={() => dispatchOemIntent({ target: "contact", tab: "sample" })}
                className="border-brand text-brand hover:bg-brand/5 inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full border bg-white px-7 py-3.5 text-sm font-bold whitespace-nowrap transition-colors"
              >
                6個無料サンプルを試す
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
