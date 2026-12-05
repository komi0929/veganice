import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/app/components/Footer";
import OemHeader from "../components/OemHeader";
import OemForWhomSection from "../components/OemForWhomSection";
import OemCoursesSection from "../components/OemCoursesSection";
import OemFlavorsCatalogSection from "../components/OemFlavorsCatalogSection";
import OemSimulatorSection from "../components/OemSimulatorSection";
import OemTimelineSection from "../components/OemTimelineSection";
import OemFAQSection from "../components/OemFAQSection";
import OemContactSection from "../components/OemContactSection";
import OemFloatingCTA from "../components/OemFloatingCTA";

const PLAN_TITLE =
  "60個・6Lバルク（2L×3本）からつくれる、オリジナルのヴィーガンアイス｜小ロットOEM製造";
const PLAN_DESC =
  "天面シールのご支給でオリジナルカップをつくるプラン（レシピ開発費0円・60個〜）と、ご指定の食材から専用レシピを開発するプラン（開発費30,000円・60個／業務用6L〜）。国産米粉の独自製法による濃厚でなめらかな植物性アイスを小ロットで製造します。";

export const metadata: Metadata = {
  title: PLAN_TITLE,
  description: PLAN_DESC,
  robots: { index: false, follow: true },
  alternates: { canonical: "https://www.soystories.cafe/oem/plan" },
  openGraph: {
    title: `${PLAN_TITLE} | SoyStories`,
    description: PLAN_DESC,
    type: "website",
    locale: "ja_JP",
    url: "https://www.soystories.cafe/oem/plan",
    siteName: "SoyStories",
    images: [
      {
        url: "/images/gelato_circle_lineup.jpg",
        width: 1200,
        height: 630,
        alt: "SoyStories オリジナル・ヴィーガンアイスの小ロットOEM",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PLAN_TITLE} | SoyStories`,
    description: PLAN_DESC,
    images: ["/images/gelato_circle_lineup.jpg"],
  },
};

interface OemPlanPageProps {
  searchParams: Promise<{
    store?: string;
    name?: string;
    email?: string;
    phone?: string;
    c?: string;
    course?: string;
    plan?: string;
    format?: string;
    tab?: string;
    src?: string;
    s?: string;
  }>;
}

export default async function OemPlanPage({ searchParams }: OemPlanPageProps) {
  const params = await searchParams;
  const storeName = params.store?.trim() || null;

  const forwardedQuery = new URLSearchParams();
  for (const key of [
    "store",
    "name",
    "email",
    "phone",
    "c",
    "course",
    "plan",
    "format",
    "tab",
  ] as const) {
    const val = params[key]?.trim();
    if (val) {
      forwardedQuery.set(key, val);
    }
  }
  const srcVal = params.src?.trim() || params.s?.trim() || "oem_plan";
  forwardedQuery.set("src", srcVal);
  if (params.s?.trim()) {
    forwardedQuery.set("s", params.s.trim());
  }
  const fullOemHref = `/oem?${forwardedQuery.toString()}`;

  return (
    <>
      <OemHeader isPlanPage />
      <main className="lp-friendly flex-1 pt-14 sm:pt-16">
        <section className="bg-bg-white border-b border-stone-200/70 py-10 sm:py-14">
          <div className="mx-auto max-w-5xl px-6">
            {storeName && (
              <p className="bg-brand/10 text-brand mb-3 inline-block rounded-full px-4 py-1 text-xs font-bold">
                {storeName} 様 向け オリジナルアイス製造のご案内
              </p>
            )}
            <p className="text-brand text-xs font-bold tracking-wide">
              乳・卵・小麦・白砂糖不使用｜国産米粉製法のヴィーガンアイスOEM
            </p>
            <h1 className="text-ink mt-2 font-serif text-[23px] leading-[1.38] font-bold tracking-[-0.02em] sm:text-4xl">
              <span className="whitespace-nowrap">60個・6Lバルク（2L×3本）</span>
              <span className="whitespace-nowrap">からつくれる、</span>
              <span className="mt-0.5 block">
                <span className="whitespace-nowrap">オリジナルの</span>
                <span className="whitespace-nowrap">ヴィーガンアイス。</span>
              </span>
            </h1>
            <p className="text-ink-light mt-3 max-w-3xl text-sm leading-[1.8] sm:text-[15px]">
              定番フレーバーを使って天面シールをご支給いただく
              <strong className="text-ink font-bold">
                「外側だけオリジナル（開発費0円・カップ税別286円／個）」
              </strong>
              と、ご指定の食材をご提供いただき味から開発する
              <strong className="text-ink font-bold">
                「中身も外もオリジナル（レシピ開発費
                30,000円・カップ税別286円／2Lバルク税別4,000円）」
              </strong>
              の2プランからお選びいただけます。
            </p>
            <p className="text-ink mt-3 text-xs font-bold sm:text-sm">
              福岡の直営店実績：Google ★4.7（口コミ270件以上）・海外評価 HappyCow ★5.0
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-bold">
              <a
                href="#contact-form"
                className="bg-cta hover:bg-cta-hover rounded-full px-6 py-2.5 text-sm text-white transition-colors"
              >
                無料で相談・見積りする
              </a>
              <a
                href="?tab=sample#contact-form"
                className="border-brand text-brand hover:bg-brand/5 rounded-full border bg-white px-5 py-2.5 text-sm transition-colors"
              >
                サンプル6個を試す（商品代0円・着払い）
              </a>
              <Link
                href={fullOemHref}
                className="text-brand underline underline-offset-4 hover:opacity-80"
              >
                選ばれる理由・直営店実績も含めて見る
              </Link>
            </div>
          </div>
        </section>

        <OemCoursesSection />
        <OemForWhomSection />
        <OemFlavorsCatalogSection />
        <OemSimulatorSection />
        <OemTimelineSection />
        <OemFAQSection />
        <Suspense
          fallback={<div className="py-16 text-center text-sm text-gray-500">読み込み中...</div>}
        >
          <OemContactSection />
        </Suspense>
      </main>
      <Footer />
      <OemFloatingCTA />
    </>
  );
}
