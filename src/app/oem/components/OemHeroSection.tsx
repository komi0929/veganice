"use client";

import { Suspense } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { dispatchOemIntent } from "../lib/oemInteraction";

function StoreGreetingBadge() {
  const searchParams = useSearchParams();
  const store = searchParams.get("store")?.trim();
  if (!store) return null;
  return (
    <p className="bg-brand/10 text-brand mb-3 inline-block rounded-full px-3.5 py-1 text-xs font-bold">
      {store} 様 向け オリジナルアイスのご案内
    </p>
  );
}

const TRUST_POINTS = [
  "福岡の直営店で Google ★4.7・海外評価 HappyCow ★5.0",
  "ご相談から初回のお届けまで最短約1か月",
  "お支払いは納品月末締め・翌月末の請求書払い",
] as const;

export default function OemHeroSection() {
  return (
    <section className="bg-bg-white border-b border-stone-200/70 pt-7 pb-12 sm:pt-12 sm:pb-18">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-12">
          {/* 1. 見出し（スマホ最上部 ／ PC左上） */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1">
            <Suspense fallback={null}>
              <StoreGreetingBadge />
            </Suspense>
            <p className="text-brand text-xs font-bold tracking-wide">
              乳・卵・小麦・白砂糖不使用のアイスOEM
            </p>

            <h1 className="text-ink mt-2.5 font-serif text-[27px] leading-[1.4] font-bold tracking-[-0.02em] sm:text-4xl sm:leading-[1.36] lg:text-[40px]">
              <span className="block">貴店オリジナルの</span>
              <span className="block">ヴィーガンアイスを、</span>
              <span className="block">60個から。</span>
            </h1>
          </div>

          {/* 2. シズル実写（スマホはH1直下 ／ PCは右カラム） */}
          <div className="lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#f7f3ec]">
              <Image
                src="/images/hero_craft_gelato.jpg"
                alt="果物・抹茶・ショコラなど素材の色と香りを活かしたオリジナルのヴィーガンアイス"
                fill
                priority
                fetchPriority="high"
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* 3. 説明・実績・ボタン（PC左下 ／ スマホは実写直下） */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2">
            <p className="text-ink-light max-w-[65ch] text-[15px] leading-[1.85] sm:text-base">
              <span className="block">定番の味に、貴店のシールを貼る。</span>
              <span className="block">貴店の素材で、新しい味をつくる。</span>
              <span className="block">どちらも小ロットで承ります。</span>
            </p>

            <ul className="mt-4 space-y-2">
              {TRUST_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <span
                    className="bg-brand inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-white"
                    aria-hidden="true"
                  >
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  <span className="text-ink text-xs font-bold sm:text-sm">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => dispatchOemIntent({ target: "contact", tab: "oem" })}
                className="bg-cta hover:bg-cta-hover inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full px-8 py-3.5 text-sm font-bold whitespace-nowrap text-white transition-colors sm:text-base"
              >
                無料で相談する
              </button>
              <button
                type="button"
                onClick={() => dispatchOemIntent({ target: "contact", tab: "sample" })}
                className="border-brand text-brand hover:bg-brand/5 inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full border bg-white px-7 py-3.5 text-sm font-bold whitespace-nowrap transition-colors"
              >
                サンプル6個を試す（商品代0円）
              </button>
            </div>
            <p className="text-ink-muted mt-2 text-xs">
              サンプルの送料は着払いです（税込1,215〜2,615円）。発送は、年内は12/31まで、年明けは1/3からです。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
