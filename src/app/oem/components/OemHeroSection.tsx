"use client";

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { dispatchOemIntent } from "../lib/oemInteraction";

const QUICK_JUMP_LINKS: ReadonlyArray<{
  href: string;
  label: string;
  highlight?: boolean;
}> = [
  { href: "#about-oem", label: "選ばれる3つの理由（海外・アレルギー対応）" },
  { href: "#courses", label: "2つのOEMプラン・料金" },
  { href: "#simulator", label: "総額・粗利シミュレーター" },
  { href: "#flavors", label: "定番11種・原材料" },
  { href: "#faq", label: "疑問を検索（Q&A）", highlight: true },
];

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
    <section className="bg-bg-white w-full border-b border-gray-200/80 pt-4 pb-7 sm:pt-9 sm:pb-11">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-3">
          {/* 1. 屋号挨拶・ターゲット・H1見出し（スマホ最上部 ／ PC左上） */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1">
            <Suspense fallback={null}>
              <StoreGreetingBadge />
            </Suspense>
            <p className="text-brand text-xs font-bold tracking-wide">
              宿泊施設・飲食店・農園・オリジナルブランド企画まで
              <span className="whitespace-nowrap">（実店舗がない方もOK）</span>
            </p>

            <h1 className="text-ink mt-1.5 text-[21px] leading-[1.36] font-bold tracking-tight sm:mt-2 sm:text-3xl lg:text-[32px]">
              こだわりの素材やロゴでつくる、
              <span className="mt-0.5 block sm:mt-1">
                <span className="bg-[linear-gradient(transparent_65%,#f9d9e3_65%)] whitespace-nowrap">
                  小ロット・低コスト
                </span>
                の<span className="whitespace-nowrap">クラフトアイスOEM</span>
              </span>
            </h1>
          </div>

          {/* 2. おいしさ実写 ＋「業務用2Lバルク × 100ml個食カップ」対等カード（スマホはH1直下で1画面目に表示 ／ PCは右カラム全体） */}
          <div className="lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#f7f3ec] shadow-sm sm:aspect-[16/10] sm:rounded-3xl">
              <Image
                src="/images/hero_craft_gelato.jpg"
                alt="果物・抹茶・ショコラなど素材の色と香りを活かした植物性クラフトアイス"
                fill
                priority
                fetchPriority="high"
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <span className="absolute top-2.5 left-2.5 rounded-full bg-white/95 px-3 py-1 text-[10.5px] font-bold text-gray-800 shadow-2xs sm:top-3 sm:left-3 sm:text-[11px]">
                海外ゲスト評価 HappyCow ★5.0 ／ Google ★4.7
              </span>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:mt-3 sm:gap-3">
              <button
                type="button"
                onClick={() =>
                  dispatchOemIntent({
                    target: "contact",
                    tab: "oem",
                    courseId: "custom_recipe",
                    formatId: "bulk",
                  })
                }
                className="hover:border-brand/50 flex cursor-pointer items-center gap-2 rounded-2xl border border-gray-200 bg-[#faf8f4] p-2.5 text-left shadow-2xs transition-colors sm:gap-3 sm:p-3"
              >
                <div className="relative hidden h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white sm:block sm:h-14 sm:w-14">
                  <Image
                    src="/images/bulk_2l.jpg"
                    alt="夕食・ラウンジ・皿盛り提供用の業務用2Lバルク"
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div className="min-w-0">
                  <span className="text-brand block text-[10px] font-bold sm:text-[11px]">
                    夕食・ラウンジ・皿盛りに
                  </span>
                  <p className="text-ink text-xs leading-snug font-bold sm:text-sm">
                    業務用2Lバルク
                  </p>
                  <p className="text-ink-muted text-[10.5px] leading-snug sm:text-[11px]">
                    1味6L〜・<span className="whitespace-nowrap">税別¥4,000／本</span>
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  dispatchOemIntent({
                    target: "contact",
                    tab: "oem",
                    courseId: "undecided",
                    formatId: "cup",
                  })
                }
                className="hover:border-brand/50 flex cursor-pointer items-center gap-2 rounded-2xl border border-gray-200 bg-[#faf8f4] p-2.5 text-left shadow-2xs transition-colors sm:gap-3 sm:p-3"
              >
                <div className="relative hidden h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white sm:block sm:h-14 sm:w-14">
                  <Image
                    src="/images/cup_seal_houjicha_real.jpg"
                    alt="客室・売店・EC・物販用の100ml個食カップ"
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div className="min-w-0">
                  <span className="text-brand block text-[10px] font-bold sm:text-[11px]">
                    客室・売店・物販・ECに
                  </span>
                  <p className="text-ink text-xs leading-snug font-bold sm:text-sm">
                    100ml 個食カップ
                  </p>
                  <p className="text-ink-muted text-[10.5px] leading-snug sm:text-[11px]">
                    1味60個〜・<span className="whitespace-nowrap">税別¥286</span>
                    <span className="whitespace-nowrap">（¥0ロゴ可）</span>
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* 3. リード文・料金条件要点・CTAボタン（PC左下 ／ スマホは実写直下） */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2">
            <p className="text-ink-light text-xs leading-relaxed sm:text-[15px]">
              乳・卵・小麦・白砂糖不使用。国産米粉のなめらかな口どけで、
              <strong className="text-ink">
                海外のお客様（ヴィーガン・GF・HappyCow ★5.0）やアレルギー対応
              </strong>
              でも、一般のお客様と同じデザートを妥協なくお出しいただけます（
              <Link
                href="/flavors"
                target="_blank"
                className="text-brand font-bold whitespace-nowrap underline underline-offset-2 hover:opacity-80"
              >
                英語案内ページ
              </Link>
              あり）。
            </p>

            {/* 安価・小ロット・スピードを1か所に凝縮 */}
            <div className="mt-3 space-y-1.5 rounded-2xl border border-gray-200/90 bg-[#faf8f4] px-3.5 py-2.5 text-xs leading-relaxed sm:mt-3.5 sm:px-4 sm:py-3 sm:text-[13px]">
              <p className="text-ink">
                <strong className="text-brand">● 素材から専用レシピ開発：</strong>
                試作費 税別¥30,000 ／ 2Lバルク（6L〜）・100mlカップ（60個〜）両対応
              </p>
              <p className="text-ink">
                <strong className="text-brand">● 定番11種×オリジナルロゴシール：</strong>
                初期開発費 ¥0 ／ 100mlカップ 60個〜（税別¥286／個）
              </p>
              <p className="text-ink-muted pt-0.5 text-[11px] font-medium sm:text-[11.5px]">
                初回ご提案 2〜3営業日・最短約1か月納品 ／
                定期ノルマなし・納品月末締め翌月末請求書払い
              </p>
            </div>

            <div className="mt-3.5 flex flex-col gap-2 sm:mt-5 sm:flex-row sm:gap-2.5">
              <a
                href="#contact-form"
                className="bg-cta hover:bg-cta-hover inline-flex min-h-11 items-center justify-center rounded-full px-6 py-2.5 text-sm font-bold whitespace-nowrap text-white shadow-2xs transition-colors sm:min-h-12 sm:py-3"
              >
                OEM無料相談・お見積り →
              </a>
              <button
                type="button"
                onClick={() => dispatchOemIntent({ target: "contact", tab: "sample" })}
                className="border-brand text-brand hover:bg-brand/5 inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border bg-white px-6 py-2.5 text-sm font-bold whitespace-nowrap transition-colors sm:min-h-12 sm:py-3"
              >
                まずは6個無料サンプルを試す
              </button>
            </div>
          </div>
        </div>

        {/* 知りたい項目へのクイック移動バー */}
        <nav
          aria-label="知りたい項目へのクイック移動"
          className="mt-5 rounded-2xl border border-gray-200 bg-[#faf8f4] px-3.5 py-2.5 sm:mt-7 sm:px-4"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-ink inline-flex items-center gap-1 text-xs font-bold">
              <Search className="text-brand h-3.5 w-3.5" aria-hidden="true" />
              すぐ見る：
            </span>
            {QUICK_JUMP_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                  link.highlight
                    ? "border-brand bg-brand text-white hover:opacity-90"
                    : "hover:border-brand hover:text-brand border-gray-200 bg-white text-gray-700"
                }`}
              >
                {link.highlight && <Search className="h-3 w-3 text-white" aria-hidden="true" />}
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
}
