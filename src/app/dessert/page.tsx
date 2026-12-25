import type { Metadata } from "next";
import StructuredData, { breadcrumbs, service } from "../components/StructuredData";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FloatingCTA from "../components/FloatingCTA";
import DessertHeroSection from "./components/DessertHeroSection";
import DessertReasonsSection from "./components/DessertReasonsSection";
import DessertAboutSection from "./components/DessertAboutSection";
import DessertProductsSection from "./components/DessertProductsSection";
import WholesaleMakerSection from "@/app/components/wholesale/WholesaleMakerSection";
import WholesaleOriginStorySection from "@/app/components/wholesale/WholesaleOriginStorySection";
import WholesaleReviewsSlider from "@/app/components/wholesale/WholesaleReviewsSlider";
import { WHOLESALE_FACTS } from "@/app/data/wholesaleFacts";
import DessertSampleSection from "./components/DessertSampleSection";
import DessertFAQSection from "./components/DessertFAQSection";
import OemCrossLinkBanner from "../components/OemCrossLinkBanner";

const TITLE = "飲食店・カフェ・菓子店の業務用クラフトアイス｜乳・卵・小麦・白砂糖不使用";
const DESCRIPTION =
  "福岡市のスイーツ店「SoyStories」が自社工房で作る植物性クラフトアイス。業務用1L・2Lバルク（4L〜）と100mlカップ（60個〜）を卸価格でお届けします。レストランや定食の食後に、カフェのフロートに、焼き菓子の添えに。全11種から選べる無料サンプル（6個・原則翌日発送）受付中。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "ヴィーガンアイス 業務用",
    "プラントベース デザート",
    "食後デザート 業務用",
    "焼き菓子 添えアイス 卸",
    "業務用アイス 小ロット",
    "バルクアイス",
    "乳卵小麦不使用",
    "白砂糖不使用 アイス",
    "グルテンフリー アイス",
    "福岡",
    "SoyStories",
    "ソイストーリーズ",
  ],
  openGraph: {
    title: `${TITLE} | SoyStories`,
    description: DESCRIPTION,
    type: "website",
    locale: "ja_JP",
    url: "https://www.soystories.cafe/dessert",
    siteName: "SoyStories",
    images: [
      {
        url: "/images/hero_flagship.jpg",
        width: 1200,
        height: 630,
        alt: "SoyStories 飲食店・カフェ・菓子店向け 業務用クラフトアイス",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/hero_flagship.jpg"],
  },
  alternates: {
    canonical: "https://www.soystories.cafe/dessert",
  },
};

export default function DessertPage() {
  return (
    <>
      <Header />
      <StructuredData
        graph={[
          service("/dessert", "飲食店・菓子店向け業務用クラフトアイス卸売", DESCRIPTION),
          breadcrumbs("/dessert", "業務用デザート"),
        ]}
      />
      <main className="lp-friendly flex-1">
        <DessertHeroSection />
        <WholesaleMakerSection />
        <DessertReasonsSection />
        <DessertAboutSection />
        <DessertProductsSection />
        <WholesaleOriginStorySection variant="dessert" fontTone="sans" episodeOnly />
        <WholesaleReviewsSlider
          eyebrow="お店に届いた口コミ"
          heading="福岡のお店で召し上がったお客様の声"
          lead={`福岡市のスイーツ店「SoyStories」に寄せられた口コミです。Googleマップ ${WHOLESALE_FACTS.googleRating}（${WHOLESALE_FACTS.googleReviewCount}）、ヴィーガン対応のお店を探せる世界的な口コミサイト「HappyCow」${WHOLESALE_FACTS.happyCowRating}。どちらも、アイス以外のメニューも含めたお店全体の評価です。`}
          variant="dark"
        />
        <DessertSampleSection />
        <DessertFAQSection />
        <OemCrossLinkBanner context="dessert" />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
