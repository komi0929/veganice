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

const PLAN_TITLE = "こだわりの素材やロゴでつくる｜小ロット・低コストのクラフトアイスOEM";
const PLAN_DESC =
  "宿泊施設・飲食店・農園・ブランド開発まで（実店舗がない方もOK）。海外ゲストやアレルギー対応にも好評な植物性クラフトアイスを、初期開発費0円のロゴカップ（60個〜）または試作費税別3万円の専用レシピ開発（2Lバルク6L〜／カップ60個〜）で製造。";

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
        alt: "SoyStories オリジナルロゴカップ・クラフトアイスOEMのご案内",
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
            <h1 className="text-ink text-xl leading-snug font-bold sm:text-3xl">
              こだわりの素材やロゴでつくる｜
              <span className="whitespace-nowrap">小ロット・低コスト</span>の
              <span className="whitespace-nowrap">クラフトアイスOEM</span>
            </h1>
            <p className="text-ink-light mt-2.5 text-sm leading-relaxed sm:text-[15px]">
              乳・卵・小麦・白砂糖不使用。海外のお客様（ヴィーガン・GF・HappyCow
              ★5.0）やアレルギー対応から一般のお客様まで喜ばれる植物性
              <span className="whitespace-nowrap">クラフトアイス</span>
              です。実店舗がない方や宿泊施設・生産者様でも、
              <strong>
                ②「こだわりの素材でオリジナル開発（2Lバルク6L〜／100mlカップ60個〜・試作費
                税別¥30,000）」
              </strong>
              と<strong>①「フタだけロゴ変更（100mlカップ60個〜・初期開発費¥0）」</strong>
              の2プランからスピーディーに
              <span className="whitespace-nowrap">始められます</span>（
              <span className="whitespace-nowrap">定期縛りなし</span>・
              <strong>納品月末締め翌月末請求書払い</strong>）。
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
