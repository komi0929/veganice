import type { Metadata } from "next";
import StructuredData, { breadcrumbs, service } from "../components/StructuredData";
import WholesaleHeader, { type WholesaleNavItem } from "@/app/components/wholesale/WholesaleHeader";
import WholesaleFooter from "@/app/components/wholesale/WholesaleFooter";
import WholesaleFloatingCTA from "@/app/components/wholesale/WholesaleFloatingCTA";
import WholesaleMakerSection from "@/app/components/wholesale/WholesaleMakerSection";
import WholesaleReviewsSlider from "@/app/components/wholesale/WholesaleReviewsSlider";
import WholesaleOriginStorySection from "@/app/components/wholesale/WholesaleOriginStorySection";
import { WHOLESALE_FACTS } from "@/app/data/wholesaleFacts";
import CafeHeroSection from "./components/CafeHeroSection";
import CafePolicySection from "./components/CafePolicySection";
import CafeServingSection from "./components/CafeServingSection";
import CafeFlavorsSection from "./components/CafeFlavorsSection";
import CafeSampleSection from "./components/CafeSampleSection";
import CafeFAQSection from "./components/CafeFAQSection";
import OemCrossLinkBanner from "@/app/components/OemCrossLinkBanner";

const PAGE_TITLE = "カフェ・ベーカリー・焼き菓子店の業務用アイス｜乳・卵・小麦・白砂糖不使用";
const OG_TITLE = `${PAGE_TITLE} | SoyStories`;
const DESCRIPTION =
  "福岡市のスイーツ店「SoyStories」が自社工房で作る、業務用ヴィーガンアイス。乳・卵・小麦・白砂糖不使用で、焼き菓子の添えやフロート、パフェ、アフォガートに。合計4L（1L×4本など）から味の組み合わせ自由、100mlカップは60個から。無料試食サンプル（6個・原則翌日発送）受付中。";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: DESCRIPTION,
  keywords: [
    "カフェ 業務用アイス",
    "焼き菓子 添えアイス 卸",
    "グルテンフリー アイス 業務用",
    "乳卵小麦不使用 アイス 仕入れ",
    "白砂糖不使用 業務用アイス",
    "フロート パフェ 業務用アイス",
    "SoyStories",
    "ソイストーリーズ",
  ],
  alternates: {
    canonical: "https://www.soystories.cafe/cafe",
  },
  openGraph: {
    title: OG_TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "ja_JP",
    url: "https://www.soystories.cafe/cafe",
    siteName: "SoyStories",
    images: [
      {
        url: "/images/soystories_icecream.1.jpg",
        width: 1200,
        height: 630,
        alt: "SoyStories カフェ・ベーカリー・菓子店向け 業務用クラフトアイス",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: DESCRIPTION,
    images: ["/images/soystories_icecream.1.jpg"],
  },
};

const navItems: WholesaleNavItem[] = [
  { label: "作っているお店", href: "#store" },
  { label: "アイスの特長", href: "#policy" },
  { label: "お店での出し方", href: "#serving" },
  { label: "11種の味・条件", href: "#flavors" },
  { label: "はじまりの話", href: "#story" },
  { label: "無料サンプル", href: "#contact-form" },
];

export default function CafePage() {
  return (
    <>
      <WholesaleHeader pageHref="/cafe" navItems={navItems} />
      <StructuredData
        graph={[
          service("/cafe", "カフェ向け業務用クラフトアイス卸売", DESCRIPTION),
          breadcrumbs("/cafe", "カフェ向け業務用アイス"),
        ]}
      />
      <main className="flex-1">
        <CafeHeroSection />
        <WholesaleMakerSection />
        <CafePolicySection />
        <CafeServingSection />
        <CafeFlavorsSection />
        <WholesaleOriginStorySection variant="cafe" episodeOnly />
        <WholesaleReviewsSlider
          eyebrow="お客様の口コミ"
          heading="福岡のお店に届いた声"
          lead={`福岡市で営むスイーツ店「SoyStories」に寄せられた口コミです。Googleマップの評価は${WHOLESALE_FACTS.googleRating}（${WHOLESALE_FACTS.googleReviewCount}）。アイス以外のメニューも含めた、お店全体の評価です。`}
          sourceNote="口コミは、GoogleマップとHappyCow（ヴィーガン対応のお店を探せる世界的な口コミサイト）からの抜粋です。"
          variant="dark"
        />
        <CafeSampleSection />
        <CafeFAQSection />
        <OemCrossLinkBanner context="cafe" />
      </main>
      <WholesaleFooter
        taglineLines={[
          "焼き菓子やドーナツ、ドリンクの横に、",
          "乳・卵・小麦・白砂糖不使用のアイスを。",
        ]}
        navItems={navItems}
        oemSrc="cafe_footer"
      />
      <WholesaleFloatingCTA />
    </>
  );
}
