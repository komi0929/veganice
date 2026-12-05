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

const PLAN_TITLE = "ヴィーガンアイスの小ロットOEM｜あなたの素材やロゴで60個・6Lから";
const PLAN_DESC =
  "乳・卵・小麦・白砂糖不使用なのに濃厚でなめらかなヴィーガンアイスを小ロットOEM製造。初期開発費0円のロゴカップ（60個〜）と、こだわりの素材からつくる専用開発（60個・業務用6L〜）の2プラン。";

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
        alt: "SoyStories ヴィーガンアイスOEMのご案内",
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
            <p className="text-brand text-xs font-bold tracking-wider">
              乳・卵・小麦・白砂糖不使用の植物性ジェラート
            </p>
            <h1 className="text-ink mt-2 font-serif text-2xl leading-snug font-bold sm:text-4xl">
              あなたの素材やロゴでつくる、
              <span className="whitespace-nowrap">ヴィーガンアイス</span>の
              <span className="whitespace-nowrap">小ロットOEM。</span>
            </h1>
            <p className="text-ink-light mt-3 max-w-3xl text-sm leading-[1.8] sm:text-[15px]">
              フタにロゴを貼るだけの60個（初期開発費0円）から、果物やお茶を使った専用レシピ開発（60個・業務用6L〜）まで、定期ノルマなしで手軽に始められます。
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-bold">
              <a
                href="#contact-form"
                className="bg-cta hover:bg-cta-hover rounded-full px-6 py-2.5 text-sm text-white transition-colors"
              >
                無料で相談・見積りする
              </a>
              <Link
                href={fullOemHref}
                className="text-brand underline underline-offset-4 hover:opacity-80"
              >
                おいしさの理由・直営店実績も含めて見る
              </Link>
            </div>
          </div>
        </section>

        <OemForWhomSection />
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
