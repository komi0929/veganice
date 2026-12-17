import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import StructuredData, { breadcrumbs, service } from "../components/StructuredData";
import OemHeader from "./components/OemHeader";
import OemHeroSection from "./components/OemHeroSection";
import OemForWhomSection from "./components/OemForWhomSection";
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

const TITLE =
  "60個・6Lバルク（2L×3本）からつくれる、オリジナルのプラントベース・ヴィーガンアイス｜小ロットOEM製造";
const DESCRIPTION =
  "天面シールのご支給でオリジナルカップをつくるプラン（レシピ開発費0円・60個〜）と、ご指定の食材から専用レシピを開発するプラン（開発費30,000円・60個／業務用6L〜）。国産米粉を使った独自製法によるなめらかなプラントベース（植物性）・ヴィーガンアイスを小ロットでOEM受託製造します。";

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
        ? `フタの丸シールをご用意いただくだけで、100mlカップ1個税別${PRICING_CONSTANTS.cupOemPriceExTax}円・1味${minCups}個から。`
        : `こだわりの素材で専用レシピを開発。100mlカップ${minCups}個または業務用バルク${minBulkLiters}Lから。`,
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
      "オリジナルロゴ入りカップや、こだわりの素材を使ったヴィーガンアイスを2L業務用バルク（6L〜）・100ml個食カップ（60個〜）の小ロットで受託製造します。"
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
        name: "無料相談・お見積り",
        text: "ご希望の用途や素材を伺い、お見積りと味の方向性をご案内します。",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "試作サンプル作成（プラン②のみ・2回まで）",
        text: "1回目の試作をお届けし、ご試食後のご意見をもとに2回目の調整試作まで開発費内で仕上げます（プラン①は試作不要）。",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "最短約1か月で全国納品",
        text: "味とデザインを確定後、専用工房で製造し全国へ冷凍便でお届けします。",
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
        <OemCoursesSection />
        <OemForWhomSection />
        <OemPremiseSection />
        <OemFlavorsCatalogSection />
        <OemSimulatorSection />
        <OemTimelineSection />
        <OemYakuinProofSection />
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
              定番11フレーバーの業務用卸（最小4L〜）を見る
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <OemFloatingCTA />
    </>
  );
}
