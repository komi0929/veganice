import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import OemDetailLinks from "./components/OemDetailLinks";
import Footer from "../components/Footer";
import StructuredData, { breadcrumbs, service } from "../components/StructuredData";
import OemHeader from "./components/OemHeader";
import OemHeroSection from "./components/OemHeroSection";
import OemCoursesSection from "./components/OemCoursesSection";
import OemFlavorsCatalogSection from "./components/OemFlavorsCatalogSection";
import OemSimulatorSection from "./components/OemSimulatorSection";
import OemTimelineSection from "./components/OemTimelineSection";
import OemFAQSection from "./components/OemFAQSection";
import OemPremiseSection from "./components/OemPremiseSection";
import OemYakuinProofSection from "./components/OemYakuinProofSection";
import OemContactSection from "./components/OemContactSection";
import OemFloatingCTA from "./components/OemFloatingCTA";
import { OEM_COURSES, PRICING_CONSTANTS } from "./data/oemSpecs";

const TITLE = "小ロット・低コストのオリジナルアイスOEM｜こだわりの素材やロゴで6L・60個から";
const DESCRIPTION =
  "宿泊施設・飲食店・農園・ブランド開発まで（実店舗がない方もOK）。乳・卵・小麦・白砂糖不使用で海外のお客様（ヴィーガン・GF・HappyCow★5.0）にも好評な植物性クラフトアイスを、初期0円〜／試作3万円・6L（業務用バルク）・60個（個食カップ）からスピーディーにOEM製造。";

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
        alt: "SoyStories 専用工房でのオリジナルクラフトアイスOEM製造",
      },
    ],
  },
};

const offerCatalog = {
  "@type": "OfferCatalog",
  "@id": "https://www.soystories.cafe/oem#plans",
  name: "クラフトアイスOEM製造プラン",
  itemListElement: OEM_COURSES.map((course) => {
    const isLabelOnly = course.id === "seal_only";
    const minCups = PRICING_CONSTANTS.cupMinLot;
    const minBulkLiters = PRICING_CONSTANTS.bulkOemMinTubs * 2;

    return {
      "@type": "Offer",
      name: course.title,
      description: isLabelOnly
        ? `お客様がフタの丸シールを支給する場合、100mlカップは1個税別${PRICING_CONSTANTS.cupOemPriceExTax}円。1フレーバー${minCups}個から。`
        : `こだわりの素材で専用レシピを開発。試作開発費に加えて試作実費がかかります。100mlカップ${minCups}個または業務用バルク${minBulkLiters}Lから。`,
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
                  name: "100mlカップ単価（フタの丸シール支給時）",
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
      "ヴィーガン・植物性クラフトアイス小ロットOEM受託製造",
      "オリジナルロゴ入りカップや、こだわりの素材を使った植物性クラフトアイスを2L業務用バルク（6L〜）・100ml個食カップ（60個〜）の小ロットで受託製造します。"
    ),
    hasOfferCatalog: { "@id": offerCatalog["@id"] },
  },
  offerCatalog,
  {
    "@type": "HowTo",
    name: "オリジナルクラフトアイスのお届けまでの流れ",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "無料相談・専用ご提案ページ確認",
        text: "ご希望の素材や用途を伺い、お見積りと味の方向性をご提案します。",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "試作2案×各3個（オリジナル開発時）",
        text: "配合の異なる2案を各3個、計6個お届けします（プラン①は試作不要）。",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "最短約1か月全国納品",
        text: "味と表示を確定後、専用工房で製造し、全国へ冷凍便で納品します。",
      },
    ],
  },
  breadcrumbs("/oem", "小ロットOEM"),
];

/**
 * 決定版 OEM LP（1本送れば全体像＋疑問検索＋相談申込が一発で完結する構成）
 * 1. FV＋クイック移動バー → 2. 30秒全体比較表＆2プラン → 3. 定番11種・原材料・アレルゲン早見
 * → 4. 初期総額・利益試算＋地域別送料表＆冷凍庫サイズ → 5. 丸シール＆持込素材ルール＋納品4ステップ
 * → 6. キーワード検索＆カテゴリ別Q&A（実質問15問） → 7. 3つの特徴＆福岡直営店実績 → 8. 相談・サンプル申込フォーム
 */
export default function OemFullPage() {
  return (
    <>
      <StructuredData graph={oemJsonLd} />
      <OemHeader isPlanPage={false} />
      <main className="lp-friendly flex-1 pt-14 sm:pt-16">
        <OemHeroSection />
        <OemPremiseSection />
        <OemCoursesSection />
        <OemSimulatorSection />
        <OemFlavorsCatalogSection />
        <OemTimelineSection />
        <OemYakuinProofSection />
        <OemFAQSection />
        <Suspense
          fallback={<div className="py-16 text-center text-sm text-gray-500">読み込み中...</div>}
        >
          <OemContactSection />
        </Suspense>

        <section className="border-t border-gray-200 bg-[#f7f3ec] py-12">
          <div className="mx-auto max-w-4xl space-y-4 px-6">
            <OemDetailLinks />
            <div className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-white p-6 shadow-2xs sm:flex-row sm:items-center sm:p-7">
              <div>
                <p className="text-brand text-xs font-bold">
                  オリジナル開発の前に、定番品の導入をご検討の方へ
                </p>
                <h2 className="text-ink mt-1 text-base font-bold sm:text-lg">
                  定番11フレーバーの業務用卸（最小4L〜／個食カップ60個〜）もございます
                </h2>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3 sm:flex-col">
                <Link
                  href="/oem/guide"
                  className="text-brand border-brand rounded-full border px-6 py-3 text-center text-sm font-bold hover:bg-[#f7f3ec]"
                >
                  小ロットOEM完全ガイド →
                </Link>
                <Link
                  href="/wholesale"
                  className="bg-brand hover:bg-brand-dark rounded-full px-6 py-3 text-center text-sm font-bold text-white transition-colors"
                >
                  定番フレーバー卸を見る →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <OemFloatingCTA />
    </>
  );
}
