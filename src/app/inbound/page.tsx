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

const PAGE_TITLE = "海外のお客様に喜ばれる日本の植物性アイス｜甘味処・抹茶カフェ・喫茶店向け業務用";
const DESCRIPTION =
  "海外からのヴィーガン・乳製品を控えるお客様にも、日本の甘味を一緒に楽しんでもらえる一品を。今の看板メニューや自家製アイスはそのままに、海外旅行者からHappyCow 5.0・Google ★4.7と絶賛される乳・卵・小麦・白砂糖不使用のクラフトアイスを一品足せます。無料試食サンプル6個・翌日発送。";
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

const OVERSEAS_FIRST_NAMES = [
  "Audrey Price さん",
  "amanda weidman さん",
  "Shannon Barkley-Nakajima さん",
  "Lauren Baker さん",
  "Cristina Paulo さん",
];

const INBOUND_REVIEWS = [
  ...OVERSEAS_FIRST_NAMES.flatMap((name) =>
    WHOLESALE_REVIEWS.filter(({ who }) => who === name).map((item) => {
      if (item.who === "Audrey Price さん") {
        return {
          ...item,
          quote: [
            "13年間ヴィーガンだけど、抹茶アイスが一番好き！",
            "アメリカに帰ったらきっと夢に見ると思う。",
          ],
          tag: "アメリカから日本旅行で来店（ヴィーガン歴13年）",
        };
      }
      if (item.who === "amanda weidman さん") {
        return {
          ...item,
          quote: ["今まで食べた抹茶の中で最高の味！", "英語メニューもあり最高の体験でした。"],
          tag: "海外から日本旅行中に来店",
        };
      }
      if (item.who === "Lauren Baker さん") {
        return {
          ...item,
          quote: ["今まで食べた中で一番美味しいアイス", "（しかもヴィーガン）！NYより愛を込めて"],
          tag: "ニューヨークから日本旅行で来店",
        };
      }
      return item;
    })
  ),
  ...WHOLESALE_REVIEWS.filter(({ who }) => !OVERSEAS_FIRST_NAMES.includes(who)),
];

const navItems: WholesaleNavItem[] = [
  { label: "店頭での喜ばれ方", href: "#serving" },
  { label: "海外客の声", href: "#reviews" },
  { label: "11種の味・英語表記", href: "#flavors" },
  { label: "無料サンプル", href: "#contact-form" },
  { label: "よくある質問", href: "#faq" },
];

export default function InboundPage() {
  return (
    <>
      <WholesaleHeader pageHref="/inbound" navItems={navItems} />
      <StructuredData
        graph={[
          service(
            "/inbound",
            "甘味処・カフェ向けインバウンド対応業務用クラフトアイス",
            DESCRIPTION
          ),
          breadcrumbs("/inbound", "インバウンド対応 業務用アイス"),
        ]}
      />
      <main className="flex-1">
        <InboundHeroSection />
        <InboundServingSection />
        <WholesaleReviewsSlider
          eyebrow="HappyCow 5.0満点 ・ Google ★4.7（福岡の直営店）"
          heading="「日本で抹茶アイスを食べられるなんて！」海外旅行者から届く声"
          lead={`福岡の直営店（Google ${WHOLESALE_FACTS.googleRating}・${WHOLESALE_FACTS.googleReviewCount}）には欧米・アジア・豪州から多くの旅行者が訪れ、ヴィーガンの方にも一緒のテーブルのご友人・ご家族にも「旅一番の思い出になった」と喜ばれています。`}
          variant="dark"
          items={INBOUND_REVIEWS}
        />
        <InboundReasonsSection />
        <InboundFlavorsSection />
        <InboundSampleSection />
        <WholesaleOriginStorySection variant="inbound" />
        <InboundFAQSection />
        <OemCrossLinkBanner context="cafe" />
      </main>
      <WholesaleFooter
        taglineLines={[
          "海外のお客様にも、同じテーブルのご友人・ご家族にも、",
          "日本の甘味を楽しんでもらえる一品を。",
        ]}
        navItems={navItems}
        oemSrc="inbound_footer"
      />
      <WholesaleFloatingCTA />
    </>
  );
}
