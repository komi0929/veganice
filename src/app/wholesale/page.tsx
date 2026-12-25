import type { Metadata } from "next";
import StructuredData, { breadcrumbs, service } from "../components/StructuredData";
import Image from "next/image";
import Link from "next/link";
import WholesaleHeader, { type WholesaleNavItem } from "@/app/components/wholesale/WholesaleHeader";
import WholesaleFooter from "@/app/components/wholesale/WholesaleFooter";
import WholesaleFloatingCTA from "@/app/components/wholesale/WholesaleFloatingCTA";
import WholesaleFlavorGrid, {
  type WholesaleFlavorGroup,
} from "@/app/components/wholesale/WholesaleFlavorGrid";
import WholesaleContactCard from "@/app/components/wholesale/WholesaleContactCard";
import ShippingRatesDetails from "@/app/components/ShippingRatesDetails";
import { WHOLESALE_FACTS } from "@/app/data/wholesaleFacts";
import { PRICING_CONSTANTS } from "@/app/oem/data/oemSpecs";

const PAGE_TITLE = "ヴィーガンアイス定番11種の業務用卸（1L・2L容器／100mlカップ）";
const PAGE_DESC =
  "福岡市のスイーツ店「SoyStories」が自社工房で作るヴィーガンアイスの業務用卸。乳・卵・小麦・白砂糖不使用の定番11種を、店内用の1L・2L容器は合計4L、販売用の100mlカップは60個からお届けします。翌月末の請求書払い。";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  robots: { index: true, follow: true },
  alternates: { canonical: "https://www.soystories.cafe/wholesale" },
  openGraph: {
    title: `${PAGE_TITLE} | SoyStories`,
    description: PAGE_DESC,
    type: "website",
    locale: "ja_JP",
    url: "https://www.soystories.cafe/wholesale",
    siteName: "SoyStories",
    images: [
      {
        url: "/images/gelato_cup_tower.jpg",
        width: 1200,
        height: 630,
        alt: "SoyStoriesのヴィーガンアイス 100mlカップ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | SoyStories`,
    description: PAGE_DESC,
    images: ["/images/gelato_cup_tower.jpg"],
  },
};

const navItems: WholesaleNavItem[] = [
  { label: "価格・最小ロット", href: "#formats" },
  { label: "全11種の味", href: "#flavors" },
  { label: "お取引条件", href: "#terms" },
  { label: "無料サンプル申込", href: "#contact-form" },
];

const standardFlavorGroups: WholesaleFlavorGroup[] = [
  {
    title: "ミルク・カカオ・茶葉系（6種）",
    subtitle: "食後のデザートや、焼き菓子に添える一品に",
    items: [
      {
        displayName: "UMAMIバニラ",
        image: "/images/flavors/umami_vanilla.png",
        note: "甘酒と白みそのコク",
        badge: "人気 1位",
      },
      {
        displayName: "抹茶",
        image: "/images/flavors/matcha.png",
        note: "抹茶のほろ苦さに甘酒のコク",
        badge: "人気 2位",
      },
      {
        displayName: "ショコラ",
        image: "/images/flavors/chocolate.png",
        note: "カカオが濃く、生チョコのような食感",
        badge: "人気 3位",
      },
      {
        displayName: "バニラココナッツ",
        image: "/images/flavors/vanilla_coconut.png",
        note: "ココナッツが香る、さっぱりした甘さ",
      },
      {
        displayName: "ほうじ茶",
        image: "/images/flavors/houjicha.png",
        note: "香ばしい茶葉の香りと軽い後味",
      },
      {
        displayName: "アールグレイ",
        image: "/images/flavors/earl_gray.png",
        note: "ベルガモットが香る紅茶の味",
      },
    ],
  },
  {
    title: "フルーツ系（5種・豆乳不使用）",
    subtitle: "お食事の後やフロートに合う、さっぱりした果実の味",
    items: [
      {
        displayName: "マンゴー",
        image: "/images/flavors/mango.png",
        note: "完熟マンゴーの濃い甘み",
      },
      {
        displayName: "ミックスベリー",
        image: "/images/flavors/berry_mix.png",
        note: "苺と木苺の甘酸っぱさ",
      },
      {
        displayName: "もも",
        image: "/images/flavors/peach.png",
        note: "国産白桃のやさしい香り",
      },
      {
        displayName: "りんご",
        image: "/images/flavors/apple.png",
        note: "国産りんご果汁のすっきりした甘み",
      },
      {
        displayName: "ドラゴンフルーツ",
        image: "/images/flavors/dragon_fruit.png",
        note: "パインとココナッツを合わせた果実味",
      },
    ],
  },
];

const termsRows = [
  {
    label: "業務用バルク価格",
    value: "1L 税別 ¥2,000 ／ 2L 税別 ¥4,000（全11種同価格。合計4Lから、味の組み合わせは自由）",
  },
  {
    label: "定番カップ価格",
    value: `100mlカップ 税別 ¥${PRICING_CONSTANTS.cupBasePriceExTax}（税込 ¥${PRICING_CONSTANTS.cupBasePriceTaxIncl}・SoyStoriesラベル付き。60個から、1箱ぴったりの120個がおすすめ）`,
  },
  { label: "1Lあたりの杯数目安", value: WHOLESALE_FACTS.scoopsPerLiter },
  { label: "無料試食サンプル", value: WHOLESALE_FACTS.sampleTerms },
  { label: "クール冷凍便送料", value: WHOLESALE_FACTS.shippingGuide },
  { label: "お支払い条件", value: WHOLESALE_FACTS.payment },
  { label: "お届け目安", value: WHOLESALE_FACTS.leadTime },
  { label: "不使用素材", value: WHOLESALE_FACTS.freeFromAdditivesAndWhiteSugar },
  { label: "アレルゲン管理", value: WHOLESALE_FACTS.allergen },
] as const;

interface WholesaleBriefPageProps {
  searchParams: Promise<{
    store?: string;
    name?: string;
    email?: string;
    phone?: string;
    c?: string;
    s?: string;
  }>;
}

/**
 * 【LP-D】定番卸LP（/oem からの遷移・既存商談先への共有用）
 * 「①業務用バルク（4L〜）」「②定番100mlカップ（60個〜）」の
 * 仕様・全11フレーバー・取引条件・無料サンプル申込フォームを端的にまとめる。
 */
export default async function WholesaleBriefPage({ searchParams }: WholesaleBriefPageProps) {
  const params = await searchParams;
  const storeName = params.store?.trim() || null;

  const oemForward = new URLSearchParams();
  for (const key of ["store", "name", "email", "phone", "c", "s"] as const) {
    const val = params[key]?.trim();
    if (val) {
      oemForward.set(key, val);
    }
  }
  oemForward.set("src", "wholesale");
  const hasCustomerContext = Boolean(params.store?.trim() || params.c?.trim());
  const oemPlanHref = `${hasCustomerContext ? "/oem/plan" : "/oem"}?${oemForward.toString()}`;

  return (
    <>
      <WholesaleHeader pageHref="/wholesale" navItems={navItems} />
      <StructuredData
        graph={[
          service("/wholesale", "ヴィーガンアイス定番11種の業務用卸", PAGE_DESC),
          breadcrumbs("/wholesale", "業務用卸"),
        ]}
      />
      <main className="flex-1 pt-14 sm:pt-16">
        {/* 1. 要点ヘッダー ＆ 選べる2つの仕入れ形態 */}
        <section
          id="formats"
          className="scroll-mt-16 border-b border-stone-200/80 bg-[#f7f3ec] py-10 sm:py-16"
        >
          <div className="mx-auto max-w-5xl px-6">
            {storeName ? (
              <p className="bg-brand/10 text-brand mb-3 inline-block rounded-full px-4 py-1 font-sans text-xs font-bold">
                {storeName} 様へ 定番アイス11種の卸のご案内
              </p>
            ) : (
              <p className="bg-brand/10 text-brand mb-3 inline-block rounded-full px-3.5 py-1 font-sans text-xs font-bold">
                定番アイス11種の業務用卸
              </p>
            )}

            <h1 className="text-ink text-2xl leading-snug font-bold sm:text-3xl">
              福岡市のスイーツ店「SoyStories」が自社工房で作る、ヴィーガンアイス
            </h1>
            <p className="text-ink-light mt-3 max-w-3xl font-sans text-sm leading-relaxed sm:text-[15px]">
              株式会社ヒトコトが営むスイーツ店「SoyStories」と、同じ福岡市内にある自社アイス工房。その工房で作る定番11種を、飲食店やショップに卸しています。乳・卵・小麦・白砂糖は不使用。国産米粉を使った独自の製法で、氷っぽさのないなめらかな口どけに仕上げました。乳脂肪ゼロで、食後の後味も軽やかです。
            </p>
            <p className="text-ink mt-3 max-w-3xl font-sans text-sm leading-relaxed sm:text-[15px]">
              <strong>店内用は1L 税別2,000円・合計4Lから。</strong>
              <strong>
                販売用の100mlカップは1個 税別{PRICING_CONSTANTS.cupBasePriceExTax}円・60個から。
              </strong>
              お支払いは月末締め・翌月末の請求書払いです。
            </p>

            {/* 実物写真つき 2形態カード */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* ① 業務用バルク */}
              <div className="overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-2xs">
                <div className="relative aspect-[16/9] w-full bg-stone-100">
                  <Image
                    src="/images/bulk_2l.jpg"
                    alt="業務用1L・2Lバルク容器"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="bg-brand absolute top-3 left-3 rounded-full px-3.5 py-1 font-sans text-xs font-bold text-white">
                    店内のデザート・パフェに
                  </span>
                </div>
                <div className="p-6">
                  <h2 className="text-ink text-lg font-bold">① 業務用バルク（1L・2Lの角型容器）</h2>
                  <p className="text-brand mt-1.5 font-sans text-xl font-bold">
                    1L 税別 ¥2,000 ／ 2L 税別 ¥4,000
                  </p>
                  <p className="text-ink-light mt-2 font-sans text-xs leading-relaxed sm:text-[13px]">
                    1Lで約12〜20皿、1皿あたりの原価は約100〜167円（税別）。冷凍庫の広さに合わせて、1Lと2Lを組み合わせられます。
                  </p>
                  <p className="text-ink mt-3 rounded-xl bg-[#faf8f4] px-3.5 py-2 font-sans text-xs font-bold">
                    最小ロット：合計4L（例：1L×4本、2L×2本。味の組み合わせは自由）
                  </p>
                </div>
              </div>

              {/* ② 定番100ml個食カップ */}
              <div className="overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-2xs">
                <div className="relative aspect-[16/9] w-full bg-stone-100">
                  <Image
                    src="/images/gelato_cup_tower.jpg"
                    alt="SoyStoriesラベル付き100mlカップ"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="bg-brand absolute top-3 left-3 rounded-full px-3.5 py-1 font-sans text-xs font-bold text-white">
                    テイクアウト・レジ横・売店に
                  </span>
                </div>
                <div className="p-6">
                  <h2 className="text-ink text-lg font-bold">
                    ② 定番100mlカップ（SoyStoriesラベル付き）
                  </h2>
                  <p className="text-brand mt-1.5 font-sans text-xl font-bold">
                    1個 税別 ¥{PRICING_CONSTANTS.cupBasePriceExTax}
                    <span className="text-ink-muted ml-1.5 text-xs font-normal">
                      （税込 ¥{PRICING_CONSTANTS.cupBasePriceTaxIncl}）
                    </span>
                  </p>
                  <p className="text-ink-light mt-2 font-sans text-xs leading-relaxed sm:text-[13px]">
                    1個ずつカップに入った、食べきりサイズ。ラベルを貼った状態で届くので、そのまま店頭やテイクアウトで販売できます。
                  </p>
                  <p className="text-ink mt-3 rounded-xl bg-[#faf8f4] px-3.5 py-2 font-sans text-xs font-bold">
                    最小ロット：60個（120個で1箱ぴったり）
                  </p>
                </div>
              </div>
            </div>

            {/* アクション＆相互リンク */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 font-sans text-xs">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="#contact-form"
                  className="bg-cta hover:bg-cta-hover rounded-full px-5 py-2.5 font-bold text-white transition-colors"
                >
                  試食サンプル6個を申し込む ↓
                </a>
                <span className="text-ink-muted text-[11.5px]">
                  商品代0円・送料のみ着払い（税込1,215〜2,615円）
                </span>
                <Link
                  href="/dessert"
                  className="text-ink-light hover:text-brand rounded-full border border-stone-300 bg-white px-4 py-2.5 font-bold transition-colors"
                >
                  アイスの製法・特長を詳しく見る
                </Link>
              </div>
              <Link
                href={oemPlanHref}
                className="text-brand font-bold underline underline-offset-4"
              >
                オリジナルアイスの製造（OEM）はこちら →
              </Link>
            </div>
          </div>
        </section>

        {/* 2. 全11フレーバー一覧（タップで原材料・栄養モーダル表示） */}
        <section id="flavors" className="bg-bg-white scroll-mt-16 py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-6">
            <p className="text-brand font-sans text-xs font-bold tracking-wider">定番の味</p>
            <h2 className="text-ink mt-1 text-2xl font-bold sm:text-3xl">
              全11種、同じ価格で組み合わせ自由
            </h2>
            <p className="text-ink-light mt-2 font-sans text-sm leading-relaxed">
              気になる味を押すと、原材料・アレルゲン・栄養成分が見られます。
            </p>

            <div className="mt-8">
              <WholesaleFlavorGrid groups={standardFlavorGroups} />
            </div>
          </div>
        </section>

        {/* 3. お取引条件まとめ */}
        <section id="terms" className="scroll-mt-16 bg-[#f7f3ec] py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-6">
            <p className="text-brand font-sans text-xs font-bold tracking-wider">お取引条件</p>
            <h2 className="text-ink mt-1 text-2xl font-bold sm:text-3xl">価格・送料・お支払い</h2>

            <div className="mt-6 overflow-hidden rounded-3xl border border-stone-200/80 bg-white">
              <dl className="divide-y divide-stone-200/70">
                {termsRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[11rem_1fr] sm:gap-5 sm:px-7"
                  >
                    <dt className="text-brand font-sans text-xs font-bold sm:text-sm">
                      {row.label}
                    </dt>
                    <dd className="text-ink font-sans text-sm leading-relaxed">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <ShippingRatesDetails defaultOpen className="mt-5" />
          </div>
        </section>

        {/* 4. 無料試食サンプル（6個）・お問い合わせフォーム */}
        <section id="contact-form" className="bg-bg-white scroll-mt-16 py-14 sm:py-20">
          <div className="mx-auto max-w-3xl px-6">
            <div className="mb-8 text-center">
              <p className="text-brand font-sans text-xs font-bold tracking-wider">
                商品代無料・送料のみ着払い
              </p>
              <h2 className="text-ink mt-1.5 text-2xl font-bold sm:text-3xl">
                無料試食サンプル（6個）・お取引のご相談
              </h2>
              <p className="text-ink-light mt-2 font-sans text-sm leading-relaxed">
                まずは6個、お店で食べてみてください。口どけと後味をお確かめのうえ、ご検討いただければと思います。
              </p>
            </div>

            <WholesaleContactCard
              source="wholesale"
              companyLabel="お店・会社のお名前"
              companyPlaceholder="例：レストラン〇〇 ／ カフェ〇〇"
              emailPlaceholder="info@example.jp"
              addressPlaceholder="都道府県・市区町村・番地・建物名"
              deliveryDescription="受け取りやすい曜日・時間帯があればお選びください（任意）。"
              deliveryNotePlaceholder="例：火曜定休、14〜16時が受け取りやすいです"
              notesLabel="検討中の商品・メモ"
              notesPlaceholder="例：2Lバルクを検討中 ／ 100mlカップの店頭販売も検討中"
              inquiryPlaceholder="例：定番カップ60個と業務用バルクを一緒に送ってもらえるか相談したいです。"
              presetTitle="人気の定番6種セット"
              presetDescription="UMAMIバニラ・抹茶・ほうじ茶・ショコラ・マンゴー・ミックスベリーを1個ずつ"
              presetFlavors={[
                "UMAMIバニラ",
                "抹茶",
                "ほうじ茶",
                "ショコラ",
                "マンゴー",
                "ミックスベリー",
              ]}
            />
          </div>
        </section>
      </main>
      <WholesaleFooter
        taglineLines={[
          "福岡市のスイーツ店が自社工房で作るヴィーガンアイス。",
          "業務用バルクは4L、100mlカップは60個から。",
        ]}
        navItems={navItems}
        oemSrc="wholesale_footer"
      />
      <WholesaleFloatingCTA />
    </>
  );
}
