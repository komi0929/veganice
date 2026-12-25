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
  "Googleマップ ★4.7・270件以上（アイス以外も含むお店全体の評価）",
  "HappyCow ★5.0（ヴィーガン対応のお店を探せる世界的な口コミサイト）",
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
            <p className="text-brand text-xs leading-relaxed font-bold tracking-wide">
              福岡市のスイーツ店「SoyStories」が
              <span className="inline-block">自社工房で作るヴィーガンアイス</span>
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

          {/* 3. 説明・価格・実績・ボタン（PC左下 ／ スマホは実写直下） */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2">
            <p className="text-ink-light max-w-[65ch] text-[15px] leading-[1.85] sm:text-base">
              <span className="block">なめらかな口どけと、軽やかな後味。</span>
              <span className="block">乳・卵・小麦・白砂糖は使いません。</span>
              <span className="block">定番の味を貴店のデザインで。貴店の素材で新しい味も。</span>
            </p>

            <p className="text-ink mt-4 text-sm leading-relaxed font-bold sm:text-base">
              100mlカップ 1個 税別286円〜
              <span className="inline-block">・最小60個から</span>
            </p>

            <ul className="mt-4 space-y-2">
              {TRUST_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    className="bg-brand mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-white"
                    aria-hidden="true"
                  >
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  <span className="text-ink text-xs leading-relaxed font-bold sm:text-sm">
                    {point}
                  </span>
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
              サンプルの送料は着払いです（税込1,215〜2,615円）。年内の発送は12/31まで、年明けは1/3から。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
