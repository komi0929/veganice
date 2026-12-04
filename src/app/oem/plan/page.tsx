import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/app/components/Footer";
import OemHeader from "../components/OemHeader";
import OemCoursesSection from "../components/OemCoursesSection";
import OemFlavorsCatalogSection from "../components/OemFlavorsCatalogSection";
import OemSimulatorSection from "../components/OemSimulatorSection";
import OemTimelineSection from "../components/OemTimelineSection";
import OemFAQSection from "../components/OemFAQSection";
import OemContactSection from "../components/OemContactSection";
import OemFloatingCTA from "../components/OemFloatingCTA";

const PLAN_TITLE = "OEM・ロゴ入りカップ製造プランのご案内";
const PLAN_DESC =
  "飲食店・カフェ・菓子店・生産者様向け。開発費0円のフタ丸シール変更プラン（60個〜）と、お店の素材で作るオリジナル開発プラン（6L/60個〜・翌月末請求書払い）のご案内。";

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
        alt: "SoyStories お店ロゴ入りカップ・オリジナルクラフトアイスOEMのご案内",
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
        <section
          id="about-oem"
          className="scroll-mt-16 border-b border-gray-200 bg-[#f7f3ec] py-9 sm:py-12"
        >
          <div className="mx-auto max-w-5xl px-6">
            {storeName && (
              <p className="bg-brand/10 text-brand mb-3 inline-block rounded-full px-4 py-1 text-xs font-bold">
                {storeName} 様 向け オリジナルアイスOEM・小ロット製造のご案内
              </p>
            )}
            <h1 className="text-ink text-2xl leading-snug font-bold sm:text-3xl">
              お店仕様のカップ製造・オリジナル味開発（OEM）のご案内
            </h1>
            <p className="text-ink-light mt-2.5 text-sm leading-relaxed sm:text-[15px]">
              乳・卵・小麦・白砂糖不使用、国産米粉の独自製法で仕上げた植物性クラフトアイスです。
              <strong>①「フタだけお店ロゴ（開発費¥0・1味60個〜）」</strong>と
              <strong>②「お店の素材でオリジナル開発（税別¥30,000＋実費・60個／6L〜）」</strong>
              の2プランをご用意しています。定期縛りなし、お支払いは
              <strong>納品月末締め・翌月末請求書払い</strong>です。
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
              <a
                href="#courses"
                className="bg-brand rounded-full px-4 py-2 text-white transition-colors"
              >
                2プラン比較表 ↓
              </a>
              <a
                href="#flavors"
                className="text-ink rounded-full border border-gray-300 bg-white px-4 py-2"
              >
                11種の味・原材料 ↓
              </a>
              <a
                href="#faq"
                className="text-ink rounded-full border border-gray-300 bg-white px-4 py-2"
              >
                🔍 疑問を検索（Q&amp;A） ↓
              </a>
              <a
                href="#contact-form"
                className="bg-cta hover:bg-cta-hover rounded-full px-4 py-2 text-white transition-colors"
              >
                相談・サンプル申込フォームへ ↓
              </a>
              <Link
                href={fullOemHref}
                className="text-ink-light hover:text-brand rounded-full border border-gray-300 bg-white px-4 py-2 transition-colors"
              >
                直営店実績も含めた全体ページへ
              </Link>
            </div>
          </div>
        </section>

        <OemCoursesSection />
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
