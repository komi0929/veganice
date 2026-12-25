import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import CoreValueSection from "./components/CoreValueSection";
import EconomicsSection from "./components/EconomicsSection";
import ProductsSection from "./components/ProductsSection";
import SocialProofSection from "./components/SocialProofSection";
import ContactForm from "./components/ContactForm";
import FAQSection from "./components/FAQSection";
import OemCrossLinkBanner from "./components/OemCrossLinkBanner";
import FloatingCTA from "./components/FloatingCTA";
import Footer from "./components/Footer";
import StructuredData from "./components/StructuredData";

const homeFaq = {
  "@type": "FAQPage",
  "@id": "https://www.soystories.cafe/#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "ヴィーガンでないお客様にも喜ばれますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "はい。福岡市で営むスイーツ店「SoyStories」では、ヴィーガンではないお客様から「普通のアイスより好き」というお声もいただいています。国産米粉を使った独自製法で、氷っぽさのないなめらかな口どけ。乳脂肪ゼロなので、食後も軽やかです。お店の評価は、Googleマップで★4.7（270件以上、アイス以外のメニューも含むお店全体の評価）、ヴィーガン対応のお店を探せる世界的な口コミサイト「HappyCow」で5.0です。",
      },
    },
    {
      "@type": "Question",
      name: "アレルゲン対応の詳細を教えてください",
      acceptedAnswer: {
        "@type": "Answer",
        text: "全11種、乳・卵・小麦・白砂糖不使用です。卵・乳・小麦を持ち込まない専用の工房で作っています。工房に持ち込むのはナッツ類（アーモンド・くるみ・カシューナッツ・落花生等）のみ。味によって、大豆・アーモンド・もも・りんごを含みます。",
      },
    },
    {
      "@type": "Question",
      name: "ベースの植物性ミルクは何を使っていますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "抹茶・ほうじ茶・バニラココナッツ・UMAMIバニラ・アールグレイは国産豆乳、ショコラはアーモンドミルクがベースです。フルーツ系5種（マンゴー・ミックスベリー・もも・りんご・ドラゴンフルーツ）は、果実とココナッツで作ります。豆乳を使わない味もお選びいただけます。",
      },
    },
    {
      "@type": "Question",
      name: "最小ロットと発注単位は？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "大容量の業務用バルクは4リットル分（1L×4本 または 2L×2本）から、100mlカップは60個から。味は11種から自由に組み合わせられます。",
      },
    },
    {
      "@type": "Question",
      name: "注文から届くまでどのくらいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ご注文の確定後、通常5営業日前後で発送します。ヤマト運輸のクール冷凍便で全国へお届けします。初回の無料試食サンプル（6個）は、原則お申し込みの翌営業日に発送します（※年内は12月31日まで、年明けは1月3日より発送）。",
      },
    },
    {
      "@type": "Question",
      name: "支払い方法は？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "請求書による銀行振込です。納品月の月末締め、翌月末払いでお願いしています。",
      },
    },
    {
      "@type": "Question",
      name: "OEMや専用フレーバーの開発は可能ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "はい、2通りあります。1つは、定番の味のカップに貴店オリジナルの天面シールを貼る方法。開発費は0円、1つの味につき60個からです。もう1つは、貴店の素材で専用の味を作る方法で、カップ60個または業務用6Lから承ります。",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <StructuredData graph={[homeFaq]} />
      <Header />
      <main className="flex-1">
        <HeroSection />
        <CoreValueSection />
        <EconomicsSection />
        <ProductsSection />
        <SocialProofSection />
        <ContactForm />
        <FAQSection />
        <OemCrossLinkBanner context="general" />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
