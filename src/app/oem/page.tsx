import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import StructuredData, { breadcrumbs, service } from "../components/StructuredData";
import OemHeader from "./components/OemHeader";
import OemHeroSection from "./components/OemHeroSection";
import OemPremiseSection from "./components/OemPremiseSection";
import OemCoursesSection from "./components/OemCoursesSection";
import OemFlavorsCatalogSection from "./components/OemFlavorsCatalogSection";
import OemSimulatorSection from "./components/OemSimulatorSection";
import OemTimelineSection from "./components/OemTimelineSection";
import OemYakuinProofSection from "./components/OemYakuinProofSection";
import OemFAQSection from "./components/OemFAQSection";
import OemContactSection from "./components/OemContactSection";
import OemFloatingCTA from "./components/OemFloatingCTA";
import { OEM_COURSES, PRICING_CONSTANTS } from "./data/oemSpecs";

const TITLE = "オリジナルのヴィーガンアイスを60個から｜プラントベースアイスの小ロットOEM製造";
const DESCRIPTION =
  "福岡市のスイーツ店「SoyStories」が自社工房で作る、乳・卵・小麦・白砂糖不使用のヴィーガンアイス。定番の味に貴店オリジナルの天面シールを貼るカップは開発費0円・60個から。貴店の素材でつくる味は開発費 税別30,000円、カップ60個または業務用2L×3本から承ります。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.soystories.cafe/oem",
  },
  openGraph: {
    title: `${TITLE} | SoyStories`,
    description: DESCRIPTION,
    type: "website",
    locale: "ja_JP",
    url: "https://www.soystories.cafe/oem",
    siteName: "SoyStories",
    images: [
      {
        url: "/images/gelato_circle_lineup.jpg",
        width: 1200,
        height: 630,
        alt: "SoyStories ヴィーガンアイスの小ロットOEM製造",
      },
    ],
  },
};

const offerCatalog = {
  "@type": "OfferCatalog",
  "@id": "https://www.soystories.cafe/oem#plans",
  name: "プラントベース・ヴィーガンアイスOEM製造プラン",
  itemListElement: OEM_COURSES.map((course) => {
    const isLabelOnly = course.id === "seal_only";
    const minCups = PRICING_CONSTANTS.cupMinLot;
    const minBulkLiters = PRICING_CONSTANTS.bulkOemMinTubs * 2;

    return {
      "@type": "Offer",
      name: course.title,
      description: isLabelOnly
        ? `貴店オリジナルの天面シールをフタに貼ります。100mlカップ1個税別${PRICING_CONSTANTS.cupOemPriceExTax}円・1味${minCups}個から。`
        : `貴店の素材で専用レシピを開発します。100mlカップ${minCups}個または業務用${minBulkLiters}Lから。`,
      priceSpecification: {
        "@type": "CompoundPriceSpecification",
        priceComponent: [
          {
            "@type": "UnitPriceSpecification",
            name: "開発費",
            price: course.devFeeExTax,
            priceCurrency: "JPY",
            valueAddedTaxIncluded: false,
          },
          ...(isLabelOnly
            ? [
                {
                  "@type": "UnitPriceSpecification",
                  name: "100mlカップ単価",
                  price: PRICING_CONSTANTS.cupOemPriceExTax,
                  priceCurrency: "JPY",
                  valueAddedTaxIncluded: false,
                  unitCode: "C62",
                  eligibleQuantity: {
                    "@type": "QuantitativeValue",
                    minValue: minCups,
                    unitCode: "C62",
                  },
                },
              ]
            : []),
        ],
      },
    };
  }),
};

const oemJsonLd = [
  {
    ...service(
      "/oem",
      "ヴィーガン・植物性アイスの小ロットOEM受託製造",
      "福岡市のスイーツ店「SoyStories」の自社工房で、貴店オリジナルのヴィーガンアイスをお作りします。100mlカップ60個・業務用6Lから。"
    ),
    hasOfferCatalog: { "@id": offerCatalog["@id"] },
  },
  offerCatalog,
  {
    "@type": "HowTo",
    name: "オリジナルヴィーガンアイスのお届けまでの流れ",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "ご相談",
        text: "フォームからお送りください。通常2〜3営業日以内にメールでお返事します。",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "お電話で打ち合わせ",
        text: "使い方・数量・ご希望の時期を伺い、お見積りをご案内します。",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "ご発注・準備",
        text: "プラン①は天面シールをご手配ください。プラン②は試作品をお送りし、味を決めます。",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "製造・お届け",
        text: "ご相談から最短約1か月で、全国へ冷凍便でお届けします。",
      },
    ],
  },
  breadcrumbs("/oem", "ヴィーガンアイス小ロットOEM"),
];

export default function OemFullPage() {
  return (
    <>
      <StructuredData graph={oemJsonLd} />
      <OemHeader isPlanPage={false} />
      <main className="lp-friendly flex-1 pt-14 sm:pt-16">
        <OemHeroSection />
        <OemPremiseSection />
        <OemYakuinProofSection />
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

        <section className="border-t border-stone-200/70 bg-[#f7f3ec] py-8">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 text-xs">
            <Link href="/oem/cost" className="text-brand font-bold underline underline-offset-4">
              アイスOEMの費用・小ロット相場（60個〜）
            </Link>
            <Link href="/oem/compare" className="text-brand font-bold underline underline-offset-4">
              小ロットOEMの比較と選び方
            </Link>
            <Link href="/oem/guide" className="text-brand font-bold underline underline-offset-4">
              小ロットOEMの詳細ガイド・業種別ページ一覧
            </Link>
            <Link href="/wholesale" className="text-brand font-bold underline underline-offset-4">
              定番アイスの卸を見る
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <OemFloatingCTA />
    </>
  );
}
