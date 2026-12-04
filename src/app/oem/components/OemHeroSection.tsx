"use client";

import { Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

const HERO_NUMBERS = [
  { value: "60個 / 6L〜", label: "小ロット製造・定期縛りなし" },
  { value: "¥0 / 税別¥3万", label: "シンプルな2プラン" },
  { value: "翌月末払い", label: "納品月末締め・請求書払い" },
];

const QUICK_JUMP_LINKS = [
  { href: "#courses", label: "2プラン・定番卸の比較表" },
  { href: "#flavors", label: "定番11種・原材料・アレルゲン" },
  { href: "#simulator", label: "送料・初期総額・粗利試算" },
  { href: "#specs", label: "φ72mm丸シール・持込素材条件" },
  { href: "#timeline", label: "納品までの流れ" },
  { href: "#faq", label: "🔍 よくある疑問を検索", highlight: true },
] as const;

function StoreGreetingBadge() {
  const searchParams = useSearchParams();
  const store = searchParams.get("store")?.trim();
  if (!store) return null;
  return (
    <p className="bg-brand/10 text-brand mb-2.5 inline-block rounded-full px-3.5 py-1 text-xs font-bold">
      {store} 様 向け オリジナルアイスOEM・小ロット製造のご案内
    </p>
  );
}

export default function OemHeroSection() {
  return (
    <section className="bg-bg-white w-full border-b border-gray-200/80 pt-5 pb-8 sm:pt-10 sm:pb-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
          <div className="relative md:order-2 md:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[#f7f3ec] shadow-sm">
              <Image
                src="/images/gelato_circle_lineup.jpg"
                alt="SoyStoriesの専用工房で製造する100%植物性・米粉クラフトアイス"
                fill
                priority
                fetchPriority="high"
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-gray-800 shadow-2xs">
                福岡の直営店 Google ★4.7・HappyCow ★5.0
              </span>
            </div>

            <div className="mt-3 inline-flex items-center gap-3 rounded-2xl border border-gray-200/80 bg-white p-2 pr-4 shadow-sm sm:absolute sm:-bottom-4 sm:left-4 sm:mt-0">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                <Image
                  src="/images/cup_seal_houjicha_real.jpg"
                  alt="100ml個食カップと天面丸シール"
                  fill
                  className="object-cover"
                  sizes="44px"
                />
              </div>
              <p className="text-ink text-xs leading-snug font-bold">
                物販「100ml個食カップ（60個〜）」も、
                <br />
                店内皿盛り「2Lバルク（6L〜）」も対応
              </p>
            </div>
          </div>

          <div className="md:order-1 md:col-span-6">
            <Suspense fallback={null}>
              <StoreGreetingBadge />
            </Suspense>
            <p className="text-brand text-xs font-bold tracking-wide">
              福岡の専門店 SoyStories｜卵・乳・小麦を持ち込まない専用工房
            </p>

            <h1 className="text-ink mt-2.5 text-[22px] leading-[1.4] font-bold tracking-tight sm:text-3xl lg:text-[33px]">
              お店のロゴや食材でつくる、
              <span className="mt-1 block">
                「
                <span className="bg-[linear-gradient(transparent_62%,#f9d9e3_62%)]">
                  60個からのクラフトアイスOEM
                </span>
                」
              </span>
            </h1>

            <p className="text-ink-light mt-3 text-sm leading-[1.78] sm:text-[15px]">
              乳・卵・小麦・白砂糖不使用。国産米粉の独自製法によるなめらかな口どけと甘酒・白みそのコクがある植物性アイスを、
              <strong className="text-ink">①フタだけお店ロゴ（開発費¥0・1味60個〜）</strong>と、
              <strong className="text-ink">
                ②お店の素材でオリジナル開発（税別¥30,000＋実費・60個／6L〜）
              </strong>
              の2プランでお作りします。
            </p>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <a
                href="#courses"
                className="bg-brand hover:bg-brand-dark inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-sm font-bold whitespace-nowrap text-white shadow-2xs transition-colors"
              >
                30秒でわかる全体比較を見る ↓
              </a>
              <a
                href="#contact-form"
                className="bg-cta hover:bg-cta-hover inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-sm font-bold whitespace-nowrap text-white shadow-2xs transition-colors"
              >
                無料で相談・6個試食を申し込む →
              </a>
            </div>
            <p className="text-ink-muted mt-2 text-xs">
              ※既存味の試食サンプル6個は商品代無料（クール便送料のみ着払い・原則翌日発送）
            </p>

            <dl className="mt-5 grid grid-cols-3 divide-x divide-gray-200 border-t border-gray-100 pt-4">
              {HERO_NUMBERS.map((item) => (
                <div key={item.value} className="px-2 text-center first:pl-0 last:pr-0">
                  <dt className="sr-only">{item.label}</dt>
                  <dd className="text-ink text-sm font-bold tracking-tight sm:text-lg">
                    {item.value}
                  </dd>
                  <dd className="text-ink-muted mt-0.5 text-[11px] leading-snug">{item.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* 知りたい情報へ1秒でリーチするクイックインデックス */}
        <nav
          aria-label="知りたい項目へのクイック移動"
          className="mt-7 rounded-2xl border border-gray-200 bg-[#faf8f4] p-3.5 sm:mt-9 sm:p-4"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-ink inline-flex items-center gap-1.5 text-xs font-bold">
              <Search className="text-brand h-3.5 w-3.5" aria-hidden="true" />
              知りたい項目へすぐ移動：
            </span>
            {QUICK_JUMP_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                  "highlight" in link && link.highlight
                    ? "border-brand bg-brand text-white hover:opacity-90"
                    : "hover:border-brand hover:text-brand border-gray-200 bg-white text-gray-700"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
}
