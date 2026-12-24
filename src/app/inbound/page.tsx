import type { Metadata } from "next";
import StructuredData, { breadcrumbs, service } from "../components/StructuredData";
import WholesaleHeader, { type WholesaleNavItem } from "@/app/components/wholesale/WholesaleHeader";
import WholesaleFooter from "@/app/components/wholesale/WholesaleFooter";
import WholesaleFloatingCTA from "@/app/components/wholesale/WholesaleFloatingCTA";
import WholesaleMakerSection from "@/app/components/wholesale/WholesaleMakerSection";
import WholesaleReviewsSlider from "@/app/components/wholesale/WholesaleReviewsSlider";
import { WHOLESALE_FACTS, WHOLESALE_REVIEWS } from "@/app/data/wholesaleFacts";
import InboundHeroSection from "./components/InboundHeroSection";
import InboundServingSection from "./components/InboundServingSection";
import InboundFlavorsSection from "./components/InboundFlavorsSection";
import InboundSampleSection from "./components/InboundSampleSection";
import InboundFAQSection from "./components/InboundFAQSection";

const PAGE_TITLE =
  "海外のお客様にもう一品、喜ばれるヴィーガンアイス｜甘味処・抹茶カフェ・喫茶店向け業務用";
const DESCRIPTION =
  "福岡市のスイーツ店SoyStoriesが自社工房で作る、業務用ヴィーガンアイス。今のメニューはそのままに、海外のお客様へもう一品。抹茶・ほうじ茶など全11種、1L税別2,000円・合計4Lから。無料試食サンプル6個。";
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
  "Cristina Paulo さん",
];

const INBOUND_REVIEWS = [
  ...OVERSEAS_FIRST_NAMES.flatMap((name) =>
    WHOLESALE_REVIEWS.filter(({ who }) => who === name).map((item) => {
      if (item.who === "Audrey Price さん") {
        return {
          ...item,
          quote: ["抹茶アイスクリームは今まで食べた", "ビーガンアイスクリームの中で一番好きかも！"],
          tag: "アメリカから日本旅行で来店（ヴィーガン歴13年）",
        };
      }
      if (item.who === "amanda weidman さん") {
        return {
          ...item,
          quote: ["今まで食べた抹茶の中で最高の味！"],
          tag: "海外から日本旅行中に来店",
        };
      }
      return item;
    })
  ),
  ...WHOLESALE_REVIEWS.filter(
    ({ who }) =>
      !OVERSEAS_FIRST_NAMES.includes(who) &&
      !["Lauren Baker さん", "Poonam Parekh さん"].includes(who)
  ),
].map((item) => ({ ...item, quote: [item.quote.join("")] }));

const navItems: WholesaleNavItem[] = [
  { label: "作っているお店", href: "#store" },
  { label: "出し方と原価", href: "#serving" },
  { label: "全11種・料金", href: "#flavors" },
  { label: "お客様の声", href: "#reviews" },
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
        <WholesaleMakerSection />
        <InboundServingSection />
        <InboundFlavorsSection />
        <WholesaleReviewsSlider
          eyebrow="SoyStoriesに届いた口コミ"
          heading="福岡のお店で召し上がったお客様の声"
          lead={`福岡市のお店で、アイスやスイーツを召し上がった方の感想です（Google口コミ ${WHOLESALE_FACTS.googleReviewCount}）。`}
          variant="dark"
          items={INBOUND_REVIEWS}
          slideHint="← 横にスライドして口コミを見る →"
          sourceNote="※福岡市のスイーツ店「SoyStories」に投稿されたGoogleマップの口コミです。点数はお店全体への評価です。"
        />
        <InboundSampleSection />
        <InboundFAQSection />
      </main>
      <WholesaleFooter
        taglineLines={[
          "海外のお客様にもう一品、喜ばれるヴィーガンアイスを。",
          "福岡市の自社工房から全国のお店へお届けします。",
        ]}
        navItems={navItems}
        oemSrc="inbound_footer"
      />
      <WholesaleFloatingCTA />
    </>
  );
}
