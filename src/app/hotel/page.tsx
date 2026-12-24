import type { Metadata } from "next";
import StructuredData, { breadcrumbs, service } from "../components/StructuredData";
import WholesaleHeader, { type WholesaleNavItem } from "@/app/components/wholesale/WholesaleHeader";
import WholesaleFooter from "@/app/components/wholesale/WholesaleFooter";
import WholesaleFloatingCTA from "@/app/components/wholesale/WholesaleFloatingCTA";
import WholesaleReviewsSlider from "@/app/components/wholesale/WholesaleReviewsSlider";
import WholesaleOriginStorySection from "@/app/components/wholesale/WholesaleOriginStorySection";
import WholesaleMakerSection from "@/app/components/wholesale/WholesaleMakerSection";
import { WHOLESALE_FACTS, WHOLESALE_REVIEWS } from "@/app/data/wholesaleFacts";
import HotelHeroSection from "./components/HotelHeroSection";
import HotelNoExtraPrepSection from "./components/HotelNoExtraPrepSection";
import HotelPortionSection from "./components/HotelPortionSection";
import HotelFlavorsSection from "./components/HotelFlavorsSection";
import HotelSampleSection from "./components/HotelSampleSection";
import HotelFAQSection from "./components/HotelFAQSection";
import OemCrossLinkBanner from "@/app/components/OemCrossLinkBanner";

const PAGE_TITLE = "ホテル・旅館の食後デザート・インバウンド対応に｜業務用 クラフトアイス";
const OG_TITLE = `${PAGE_TITLE} | SoyStories`;
const DESCRIPTION =
  "福岡市のスイーツ店SoyStoriesが自社工房で作る、業務用ヴィーガンアイス。会席やコースのデザートに、海外のヴィーガンのお客様にもみんなと同じ一皿を。乳・卵・小麦・白砂糖不使用、全11種、合計4Lから（1皿 約100円〜）。無料試食サンプル6個。";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: DESCRIPTION,
  keywords: [
    "旅館 デザート 業務用アイス",
    "ホテル インバウンド デザート 業務用",
    "旅館 ヴィーガン デザート 業務用",
    "グルテンフリー アイス 業務用",
    "会席 水菓子 乳卵小麦不使用",
    "売店 屋号入り カップアイス OEM",
    "SoyStories",
    "ソイストーリーズ",
  ],
  alternates: {
    canonical: "https://www.soystories.cafe/hotel",
  },
  openGraph: {
    title: OG_TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "ja_JP",
    url: "https://www.soystories.cafe/hotel",
    siteName: "SoyStories",
    images: [
      {
        url: "/images/hero_craft_gelato.jpg",
        width: 1200,
        height: 630,
        alt: "SoyStories ホテル・旅館向け 業務用植物性クラフトアイス",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: DESCRIPTION,
    images: ["/images/hero_craft_gelato.jpg"],
  },
};

const HOTEL_REVIEWS = WHOLESALE_REVIEWS.filter(
  ({ who }) => !["Lauren Baker さん", "Poonam Parekh さん"].includes(who)
).map((item) => ({ ...item, quote: [item.quote.join("")] }));

const navItems: WholesaleNavItem[] = [
  { label: "作っているお店", href: "#store" },
  { label: "アイスの特長", href: "#no-extra-prep" },
  { label: "お宿での出し方", href: "#portion" },
  { label: "全11種・料金", href: "#flavors" },
  { label: "お客様の声", href: "#reviews" },
  { label: "無料サンプル", href: "#contact-form" },
];

export default function HotelPage() {
  return (
    <>
      <WholesaleHeader pageHref="/hotel" navItems={navItems} />
      <StructuredData
        graph={[
          service("/hotel", "ホテル・旅館向け業務用クラフトアイス卸売", DESCRIPTION),
          breadcrumbs("/hotel", "ホテル・旅館向け業務用アイス"),
        ]}
      />
      <main className="flex-1">
        <HotelHeroSection />
        <WholesaleMakerSection />
        <HotelNoExtraPrepSection />
        <HotelPortionSection />
        <HotelFlavorsSection />
        <WholesaleReviewsSlider
          eyebrow="SoyStoriesに届いた口コミ"
          heading="福岡のお店で召し上がったお客様の声"
          lead={`海外からの旅行者にも、ヴィーガンではないお客様にもご来店いただいています（Google口コミ ${WHOLESALE_FACTS.googleReviewCount}）。`}
          variant="dark"
          items={HOTEL_REVIEWS}
          slideHint="← 横にスライドして口コミを見る →"
          sourceNote="※福岡市のスイーツ店「SoyStories」に投稿されたGoogleマップの口コミです。点数はお店全体への評価です。"
        />
        <WholesaleOriginStorySection variant="hotel" episodeOnly />
        <HotelSampleSection />
        <HotelFAQSection />
        <OemCrossLinkBanner context="hotel" />
      </main>
      <WholesaleFooter
        taglineLines={[
          "海外のお客様にも、アレルギーをお持ちの方にも、",
          "みんなと同じ食後のデザートを。",
        ]}
        navItems={navItems}
        oemSrc="hotel_footer"
      />
      <WholesaleFloatingCTA />
    </>
  );
}
