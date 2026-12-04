import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "../../components/Footer";
import StructuredData from "../../components/StructuredData";
import OemDetailLinks from "../components/OemDetailLinks";
import OemHeader from "../components/OemHeader";
import { PRICING_CONSTANTS } from "../data/oemSpecs";

const site = "https://www.soystories.cafe";
const canonical = site + "/oem/guide";
const updated = "2026-12-01";
const title =
  "ヴィーガン・プラントベースアイス小ロットOEM完全ガイド（6L・60個〜の費用・比較・アレルゲン管理）";
const description =
  "宿泊施設・飲食店・農園・ブランド企画（実店舗なしもOK）に対応。乳・卵・小麦を持ち込まない専用工房でプラントベース（植物性）クラフトアイスを2L業務用バルク6L〜・100mlカップ60個〜の小ロットでOEM受託製造。料金比較、必要原料量、φ72mm丸シール寸法、納期をまとめました。";
const image = site + "/images/gelato_circle_lineup.jpg";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: "SoyStories",
    type: "article",
    locale: "ja_JP",
    modifiedTime: updated,
    images: [{ url: image, alt: "SoyStoriesの植物性クラフトアイス" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const trail = [
  { name: "業務用卸トップ", path: "/" },
  { name: "小ロットOEM", path: "/oem" },
  { name: "小ロットOEM完全ガイド", path: "/oem/guide" },
];

const faq = [
  {
    question: "ヴィーガンアイス・プラントベースアイスの小ロットOEMは何個から依頼できますか？",
    answer:
      "100mlカップは1味60個からです。オリジナル開発の業務用バルクは1味6L（2L×3本）から製造します。",
  },
  {
    question: "オリジナルロゴ入りアイスにはいくらかかりますか？",
    answer:
      "OEM①は開発費0円で、天面の丸シールをご支給いただく場合、100mlカップは1個税別286円（税込目安309円）です。最小60個の商品代は税別17,160円（税込18,540円）で、100サイズ冷凍便送料は別途かかります。",
  },
  {
    question: "オリジナルの味を開発する場合、試作費はいくらですか？",
    answer:
      "OEM②は初期試作開発費が税別30,000円です。試作ごとに原材料費税別1,500円、梱包資材費税別200円、60サイズの冷凍便送料がかかります。初回は配合の異なる2案を各3カップお届けし、2回戦目まで追加開発費は0円です。",
  },
  {
    question: "乳・卵・小麦不使用のアイスやグルテンフリージェラートを製造委託できますか？",
    answer:
      "はい。SoyStoriesは卵・乳・小麦を持ち込まない福岡の専用工房で製造します。特定原材料等のうち工房に持ち込みがあるのはナッツ類のみで、ナッツ使用商品には「ナッツ使用」と明記します。",
  },
  {
    question: "自社の果実や茶葉を使う場合、どのくらい原料が必要ですか？",
    answer:
      "1味あたり、初回試作1.5Lでは果実ピューレ・果汁が約400〜800g（茶葉粉末は約40〜90g）、量産60個（約6L）では果実ピューレ・果汁が約1.8〜3.2kg（茶葉粉末は約180〜360g）が目安です。素材と加工ラインに卵・乳・小麦を含まないことを事前に原材料規格書等で確認します。",
  },
  {
    question: "カップの丸シールと食品表示は誰が用意しますか？",
    answer:
      "天面の正円φ72mm丸シール（塗り足し直径78mm・安全圏φ66mm）はお客様にご支給いただきます。側面の法定一括表示ラベルはSoyStoriesが作成しカップ側面に貼付します。",
  },
  {
    question: "全国に配送できますか？初回納品まで何日かかりますか？",
    answer:
      "福岡の専用工房から全国へヤマト運輸のクール冷凍便でお届けします。初回提案は通常2〜3営業日以内、ご相談から初回量産品のお届けまでは最短約1か月です。",
  },
  {
    question: "試作開発費と量産代金はいつ支払いますか？",
    answer:
      "試作開発費・量産代金ともに、納品月の月末締め・翌月末払い（請求書払い・銀行振込）です。",
  },
];

const organization = { "@id": site + "/#organization" };
const graph = [
  {
    "@type": "Article",
    "@id": canonical + "#article",
    headline: title,
    description,
    mainEntityOfPage: canonical,
    inLanguage: "ja",
    author: organization,
    publisher: organization,
    dateModified: updated,
    image,
  },
  {
    "@type": "FAQPage",
    "@id": canonical + "#faq",
    mainEntity: faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  },
  {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: site + path,
    })),
  },
];

const comparison = [
  ["最小ロット", "500〜3,000個程度から", "100mlカップ1味60個 ／ 2Lバルク1味6Lから"],
  [
    "カップ資材",
    "特注印刷カップが必要な場合あり",
    "汎用100mlホワイトカップ＋天面正円φ72mm丸シール",
  ],
  [
    "アレルゲン管理",
    "乳・卵・小麦を扱う共用ラインの場合あり",
    "卵・乳・小麦の持ち込みゼロ（持ち込み特定原材料等はナッツ類のみ）",
  ],
  ["初回開発費", "5万〜20万円前後＋版代", "OEM① 0円 ／ OEM② 税別30,000円＋試作実費"],
  ["お支払い", "前払い等（委託先により異なる）", "納品月末締め・翌月末請求書払い（銀行振込）"],
  ["初回納期", "2〜4か月前後", "ご相談から初回量産お届けまで最短約1か月"],
];

const price = PRICING_CONSTANTS;
const yen = (amount: number) => `税別${amount.toLocaleString("ja-JP")}円`;
const plans = [
  {
    name: "定番A｜業務用バルク",
    lot: "最小4L〜（味ミックス自由）",
    terms: `1L ${yen(price.bulk1LPriceExTax)} ／ 2L ${yen(price.bulk2LPriceExTax)}（初期費0円）`,
    use: "店内皿盛りデザートにすぐ導入したいとき。",
  },
  {
    name: "定番B｜100ml個食カップ",
    lot: `最小${price.cupMinLot}個〜`,
    terms: `1個 ${yen(price.cupBasePriceExTax)}（税込324円・初期費0円）`,
    use: "SoyStoriesラベルのまま物販・客室常備したいとき。",
  },
  {
    name: "OEM①｜フタだけオリジナルロゴ",
    lot: `1味${price.cupMinLot}個単位`,
    terms: `1個 ${yen(price.cupOemPriceExTax)}（税込目安309円・開発費0円）`,
    use: "定番11種にオリジナルロゴ丸シールを貼って客室・売店・物販に出したいとき。",
  },
  {
    name: "OEM②｜こだわりの素材でオリジナル開発",
    lot: `1味6L（2L×3本） または ${price.cupMinLot}個単位`,
    terms: `初期開発費 税別30,000円＋試作実費 ／ 量産2L ${yen(price.bulk2LPriceExTax)}・カップ${yen(price.cupOemPriceExTax)}`,
    use: "こだわりの果実・茶葉・珈琲を支給して専用レシピ（バルク／カップ）を作りたいとき。",
  },
];

const sections = [
  ["comparison", "他社OEMとの比較"],
  ["plans", "4プランと費用"],
  ["ingredients", "果実・茶葉の原料量"],
  ["labels", "φ72mm丸シールと表示"],
  ["faq", "よくある質問"],
];

const card = "scroll-mt-24 rounded-3xl bg-white p-5 shadow-2xs sm:p-8";
const heading = "text-ink text-xl font-bold tracking-tight sm:text-2xl";

export default function OemGuidePage() {
  return (
    <>
      <StructuredData graph={graph} />
      <OemHeader isGuidePage />
      <main className="lp-friendly text-ink flex-1 bg-[#f7f3ec] pt-16">
        <article className="mx-auto max-w-5xl space-y-7 px-4 py-7 sm:px-6 sm:py-10">
          <nav aria-label="パンくずリスト" className="text-xs sm:text-sm">
            <ol className="flex flex-wrap gap-2">
              {trail.slice(0, -1).map(({ name, path }) => (
                <li key={path} className="flex items-center gap-2">
                  <Link href={path} className="text-brand underline underline-offset-4">
                    {name}
                  </Link>
                  <span aria-hidden="true">›</span>
                </li>
              ))}
              <li aria-current="page" className="text-gray-600">
                {trail[2].name}
              </li>
            </ol>
          </nav>

          {/* ファーストビュー（実写＋専門店実績＋即アクション） */}
          <header className={card}>
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-7">
                <p className="text-brand inline-block rounded-full bg-[#f4f7f1] px-3 py-1 text-xs font-bold">
                  福岡のヴィーガン＆GFスイーツ専門店「SoyStories」専用工房製
                </p>
                <h1 className="mt-3 text-xl leading-snug font-bold tracking-tight sm:text-3xl">
                  {title}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-gray-700 sm:text-[15px]">
                  国内外のお客様から高く評価される国産米粉・発酵素材のクラフトアイスを、
                  <strong>2L業務用バルク6L（3本）または100mlカップ60個</strong>
                  の小ロットからOEM製造し、全国へクール冷凍便でお届けします（宿泊施設・飲食店・農園・実店舗がないブランド企画まで対応）。
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
                  <span className="rounded-lg border border-gray-200 bg-[#fcf9f4] px-2.5 py-1">
                    福岡の直営店 Google ★4.7（270件以上）
                  </span>
                  <span className="rounded-lg border border-gray-200 bg-[#fcf9f4] px-2.5 py-1">
                    HappyCow ★5.0
                  </span>
                  <span className="rounded-lg border border-gray-200 bg-[#fcf9f4] px-2.5 py-1">
                    乳・卵・小麦・白砂糖不使用
                  </span>
                </div>
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <Link
                    href="/oem#contact-form"
                    className="bg-cta hover:bg-cta-hover rounded-full px-5 py-2.5 text-center text-sm font-bold text-white transition-colors"
                  >
                    OEM無料相談・6個サンプル申込 →
                  </Link>
                  <Link
                    href="/oem#simulator"
                    className="text-brand border-brand rounded-full border px-5 py-2.5 text-center text-sm font-bold hover:bg-[#f7f3ec]"
                  >
                    初期費用・粗利を試算する
                  </Link>
                </div>
              </div>
              <div className="md:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-[#fcf9f4]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/gelato_circle_lineup.jpg"
                      alt="SoyStories 専用工房で製造する植物性クラフトアイス一覧"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                  <p className="border-t border-gray-100 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-gray-600">
                    乳脂肪ゼロのすっきり軽い後味と、国産米粉の独自製法による氷結晶感のない滑らかな口どけ。
                  </p>
                </div>
              </div>
            </div>

            <nav aria-label="ガイドの目次" className="mt-5 border-t border-gray-100 pt-4">
              <ul className="flex flex-wrap items-center gap-2">
                <li className="text-xs font-bold text-gray-500">目次：</li>
                {sections.map(([id, label]) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="text-brand block rounded-full bg-[#f7f3ec] px-3.5 py-1.5 text-xs font-bold hover:underline"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </header>

          <OemDetailLinks currentPath="/oem/guide" />

          <section id="comparison" className={card}>
            <h2 className={heading}>一般的なアイスOEM工場とSoyStories専用工房の比較</h2>
            <table className="mt-4 w-full table-fixed text-left text-xs leading-relaxed sm:text-sm">
              <thead className="bg-[#f7f3ec]">
                <tr>
                  <th scope="col" className="w-[23%] p-2 sm:p-3">
                    比較項目
                  </th>
                  <th scope="col" className="p-2 sm:p-3">
                    一般的なアイスOEM工場
                  </th>
                  <th scope="col" className="text-brand p-2 sm:p-3">
                    SoyStories専用工房
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {comparison.map(([label, typical, soy]) => (
                  <tr key={label} className="align-top">
                    <th scope="row" className="p-2 sm:p-3">
                      {label}
                    </th>
                    <td className="p-2 sm:p-3">{typical}</td>
                    <td className="p-2 font-medium sm:p-3">{soy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section id="plans" className={card}>
            <h2 className={heading}>定番卸・小ロットOEMの4プラン一覧</h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {plans.map(({ name, lot, terms, use }) => (
                <li key={name} className="rounded-2xl bg-[#f7f3ec] p-5">
                  <h3 className="font-bold">{name}</h3>
                  <p className="text-brand mt-1.5 text-sm font-bold">{lot}</p>
                  <p className="mt-1.5 text-sm leading-relaxed">{terms}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-gray-600">{use}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="ingredients" className={card}>
            <h2 className={heading}>農産物・茶葉OEMに必要な原料量目安（1味あたり）</h2>
            <table className="mt-4 w-full table-fixed text-left text-sm leading-relaxed">
              <thead className="bg-[#f7f3ec]">
                <tr>
                  <th scope="col" className="p-2 sm:p-3">
                    製造段階
                  </th>
                  <th scope="col" className="p-2 sm:p-3">
                    果実ピューレ・果汁
                  </th>
                  <th scope="col" className="p-2 sm:p-3">
                    茶葉粉末
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <th scope="row" className="p-2 sm:p-3">
                    初回試作（1.5L＝6個）
                  </th>
                  <td className="p-2 sm:p-3">約400〜800g</td>
                  <td className="p-2 sm:p-3">約40〜90g</td>
                </tr>
                <tr>
                  <th scope="row" className="p-2 sm:p-3">
                    量産60個（約6L）
                  </th>
                  <td className="p-2 sm:p-3">約1.8〜3.2kg</td>
                  <td className="p-2 sm:p-3">約180〜360g</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-3 text-sm leading-relaxed text-gray-700">
              素材そのものと加工ラインに卵・乳・小麦を含まないことを、原材料規格書等で事前確認できる素材のみお預かりします（主役素材は原則無償ご支給）。
            </p>
          </section>

          <section id="labels" className={card}>
            <h2 className={heading}>100mlカップ天面丸シール（φ72mm）と側面一括表示</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-[#fcf9f4]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/cup_seal_choco_real.jpg"
                    alt="天面にφ72mm丸シールを貼付した100mlオリジナルカップ実物"
                    fill
                    sizes="(max-width: 640px) 100vw, 420px"
                    className="object-cover"
                  />
                </div>
                <p className="p-3.5 text-xs leading-relaxed text-gray-700">
                  <strong>天面（お客様ご支給）</strong>
                  ：正円φ72mm（塗り足し78mm・文字安全圏φ66mm）。耐水フィルム＋ラミネート＋冷食糊推奨、予備5〜10%（最低＋10枚）ご支給。
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-[#fcf9f4]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/hero_white_cups_real.jpg"
                    alt="側面に法定一括表示ラベルを貼付する100mlホワイトカップ実物"
                    fill
                    sizes="(max-width: 640px) 100vw, 420px"
                    className="object-cover"
                  />
                </div>
                <p className="p-3.5 text-xs leading-relaxed text-gray-700">
                  <strong>側面（当社作成・貼付）</strong>
                  ：名称（氷菓）・原材料名・内容量・保存方法・製造所・アレルゲン・栄養成分を当社で作成し側面に貼付します。
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <a
                href="/downloads/soystories-oem-lid-sticker-72mm.ai"
                download
                className="text-brand font-bold underline underline-offset-4"
              >
                ↓ 丸シール入稿用テンプレート（.ai）をダウンロード
              </a>
              <a
                href="/downloads/soystories-oem-lid-sticker-guide-72mm.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand font-bold underline underline-offset-4"
              >
                ↗ 丸シール寸法ガイド（PDF）を開く
              </a>
            </div>
          </section>

          <section id="faq" className={card}>
            <h2 className={heading}>よくある質問（タップで開閉）</h2>
            <div className="mt-4 divide-y divide-gray-200">
              {faq.map(({ question, answer }) => (
                <details key={question} className="group py-3.5">
                  <summary className="text-brand flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold sm:text-base">
                    <span>{question}</span>
                    <span className="shrink-0 text-xs text-gray-400 transition-transform group-open:rotate-180">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-2.5 text-sm leading-relaxed text-gray-700">{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className={card}>
            <h2 className={heading}>小ロットOEMのご相談・6個無料サンプル</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-gray-700">
              ご希望のプラン・素材・予定数量をお知らせください。通常2〜3営業日以内に概算お見積りをご返信します。
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/oem#contact-form"
                className="bg-cta hover:bg-cta-hover rounded-full px-6 py-3 text-center text-sm font-bold text-white transition-colors"
              >
                小ロットOEMを無料相談する →
              </Link>
              <Link
                href="/wholesale"
                className="text-brand border-brand rounded-full border px-6 py-3 text-center text-sm font-bold hover:bg-[#f7f3ec]"
              >
                定番フレーバーの業務用卸を見る
              </Link>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
