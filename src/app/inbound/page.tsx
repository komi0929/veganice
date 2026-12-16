import type { Metadata } from "next";
import StructuredData, { breadcrumbs, service } from "../components/StructuredData";
import WholesaleHeader, { type WholesaleNavItem } from "@/app/components/wholesale/WholesaleHeader";
import WholesaleFooter from "@/app/components/wholesale/WholesaleFooter";
import WholesaleFloatingCTA from "@/app/components/wholesale/WholesaleFloatingCTA";
import WholesaleReviewsSlider from "@/app/components/wholesale/WholesaleReviewsSlider";
import WholesaleOriginStorySection from "@/app/components/wholesale/WholesaleOriginStorySection";
import { WHOLESALE_FACTS, WHOLESALE_REVIEWS } from "@/app/data/wholesaleFacts";
import InboundHeroSection from "./components/InboundHeroSection";
import InboundReasonsSection from "./components/InboundReasonsSection";
import InboundServingSection from "./components/InboundServingSection";
import InboundFlavorsSection from "./components/InboundFlavorsSection";
import InboundSampleSection from "./components/InboundSampleSection";
import InboundFAQSection from "./components/InboundFAQSection";
import OemCrossLinkBanner from "@/app/components/OemCrossLinkBanner";

const PAGE_TITLE = "甘味処・抹茶カフェ・喫茶店のインバウンド対応に｜業務用 クラフトアイス";
const DESCRIPTION =
  "いつもの甘味やドリンクに、植物性アイスという選択肢を。自家製アイスや看板メニューはそのままに、海外のお客様や乳製品を控える方にも選ばれる一品を足せます。乳・卵・小麦・白砂糖不使用、最小4L〜（1皿 約100円〜）。無料試食サンプル6個・原則翌日発送。";
const canonical = "https://www.soystories.cafe/inbound";
const images = [
  {
    url: "/images/serving/serving_monaka.jpg",
    alt: "SoyStories 甘味処・抹茶カフェ・喫茶店向け 業務用植物性クラフトアイス",
  },
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: true },
  alternates: { canonical },
  openGraph: {
    title: PAGE_TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "ja_JP",
    url: canonical,
    siteName: "SoyStories",
    images,
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: DESCRIPTION,
    images,
  },
};

const featuredNames = [
  "amanda weidman さん",
  "Shannon Barkley-Nakajima さん",
  "Cristina Paulo さん",
];
const INBOUND_REVIEWS = [
  ...featuredNames.flatMap((name) => WHOLESALE_REVIEWS.filter(({ who }) => who === name)),
  ...WHOLESALE_REVIEWS.filter(({ who }) => !featuredNames.includes(who)),
];

const navItems: WholesaleNavItem[] = [
  { label: "お店での出し方", href: "#serving" },
  { label: "3つの理由", href: "#reasons" },
  { label: "11種の味・条件", href: "#flavors" },
  { label: "お客様の声", href: "#reviews" },
  { label: "無料サンプル", href: "#contact-form" },
];

export default function InboundPage() {
  return (
    <>
      <WholesaleHeader pageHref="/inbound" navItems={navItems} />
      <StructuredData
        graph={[
          service("/inbound", "甘味処・カフェ向け業務用クラフトアイス卸売", DESCRIPTION),
          breadcrumbs("/inbound", "甘味処・カフェ向け業務用アイス"),
        ]}
      />
      <main className="flex-1">
        <InboundHeroSection />
        <InboundServingSection />
        <InboundReasonsSection />
        <InboundFlavorsSection />
        <WholesaleReviewsSlider
          eyebrow="HappyCow 5.0・Google ★4.7"
          heading="直営店に寄せられた海外・来店客の声"
          lead={`福岡の直営店（Google ${WHOLESALE_FACTS.googleRating}・${WHOLESALE_FACTS.googleReviewCount}）には海外の旅行者や食事制限のないお客様も多く来店され、「今まで食べた抹茶で一番おいしい」「普通のアイスより好き」と選ばれています。`}
          variant="dark"
          items={INBOUND_REVIEWS}
        />
        <WholesaleOriginStorySection variant="inbound" />
        <InboundSampleSection />
        <InboundFAQSection />
        <OemCrossLinkBanner context="cafe" />
      </main>
      <WholesaleFooter
        taglineLines={["いつもの甘味やドリンクに、", "乳・卵・小麦・白砂糖不使用のアイスを。"]}
        navItems={navItems}
        oemSrc="inbound_footer"
      />
      <WholesaleFloatingCTA />
    </>
  );
}
