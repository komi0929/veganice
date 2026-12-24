import type { Metadata } from "next";
import StructuredData, { breadcrumbs, service } from "../components/StructuredData";
import WholesaleHeader, { type WholesaleNavItem } from "@/app/components/wholesale/WholesaleHeader";
import WholesaleFooter from "@/app/components/wholesale/WholesaleFooter";
import WholesaleFloatingCTA from "@/app/components/wholesale/WholesaleFloatingCTA";
import { WHOLESALE_REVIEWS } from "@/app/data/wholesaleFacts";
import RetailHeroSection from "./components/RetailHeroSection";
import RetailChoiceSection from "./components/RetailChoiceSection";
import RetailPriceSection from "./components/RetailPriceSection";
import RetailStorySection from "./components/RetailStorySection";
import WholesaleReviewsSlider from "@/app/components/wholesale/WholesaleReviewsSlider";
import RetailTasteSection from "./components/RetailTasteSection";
import RetailOriginalSection from "./components/RetailOriginalSection";
import RetailFlavorsSection from "./components/RetailFlavorsSection";
import RetailSampleSection from "./components/RetailSampleSection";
import RetailFAQSection from "./components/RetailFAQSection";

const PAGE_TITLE = "店頭で販売できるヴィーガンカップアイス｜業務用卸";
const OG_TITLE = `${PAGE_TITLE} | SoyStories`;
const DESCRIPTION =
  "乳・卵・小麦・白砂糖不使用。福岡の自社工房で作る、店頭販売用の100mlカップアイスです。全11種類、1個税別300円・合計60個から。お店のオリジナルシールでの販売にも対応（税別286円・1味60個から）。無料サンプル（6個・送料のみ着払い）受付中。";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.soystories.cafe/retail",
  },
  openGraph: {
    title: OG_TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "ja_JP",
    url: "https://www.soystories.cafe/retail",
    siteName: "SoyStories",
    images: [
      {
        url: "/images/gelato_cup_tower.jpg",
        width: 1920,
        height: 1280,
        alt: "SoyStoriesのシールのカップアイス",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: DESCRIPTION,
    images: ["/images/gelato_cup_tower.jpg"],
  },
};

const navItems: WholesaleNavItem[] = [
  { label: "おいしさの理由", href: "#taste" },
  { label: "私たちについて", href: "#story" },
  { label: "全11種類", href: "#flavors" },
  { label: "仕入れ方", href: "#choice" },
  { label: "価格・ロット", href: "#price" },
  { label: "よくある質問", href: "#faq" },
  { label: "無料サンプル", href: "#contact-form" },
];

// 卸の11種類にない味（ストロベリー）や、ソフトクリームの感想と読める口コミは載せない
const cupReviews = WHOLESALE_REVIEWS.filter(
  (review) => !/lauren_baker|poonam_parekh/.test(review.image)
);

export default function RetailPage() {
  return (
    <>
      <WholesaleHeader pageHref="/retail" navItems={navItems} />
      <StructuredData
        graph={[
          service("/retail", "店頭販売向け100mlカップアイス卸売", DESCRIPTION),
          breadcrumbs("/retail", "店頭販売向けカップアイス"),
        ]}
      />
      <main className="flex-1">
        <RetailHeroSection />
        <RetailTasteSection />
        <RetailStorySection />
        <WholesaleReviewsSlider
          eyebrow="Googleの口コミより"
          heading="直売店に届いた、お客様の声"
          lead="SoyStoriesの直売店でアイスを召し上がったお客様から、Googleマップに寄せられた口コミです。"
          items={cupReviews}
          slideHint="横にスクロールできます"
          sourceNote="※点数は、アイス以外のメニューも含めたお店全体の評価です。HappyCowは、ヴィーガン対応のお店を探せる世界的な口コミサイトです"
          variant="dark"
        />
        <RetailFlavorsSection />
        <RetailChoiceSection />
        <RetailPriceSection />
        <RetailOriginalSection />
        <RetailFAQSection />
        <RetailSampleSection />
      </main>
      <WholesaleFooter
        taglineLines={["お店で販売できる、", "ヴィーガンのカップアイス"]}
        navItems={navItems}
        oemSrc="retail_footer"
      />
      <WholesaleFloatingCTA />
    </>
  );
}
