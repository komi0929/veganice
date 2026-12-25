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
const updated = "2026-12-17";
const title =
  "ヴィーガン・プラントベースアイスの小ロットOEMガイド｜6L・60個からの費用・原料量・食品表示";
const description =
  "福岡市のスイーツ店「SoyStories」が、乳・卵・小麦を持ち込まない自社工房で作るヴィーガンアイスのOEM案内。2L業務用バルクは6Lから、100mlカップは60個から。費用、他社との比較、果実・茶葉の必要量、シールと食品表示、納期をまとめました。宿泊施設・飲食店・農園のほか、実店舗のないブランドもご相談ください。";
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
  { name: "小ロットOEMガイド", path: "/oem/guide" },
];

const faq = [
  {
    question: "ヴィーガンアイス・プラントベースアイスの小ロットOEMは何個から依頼できますか？",
    answer:
      "100mlカップは1味60個からです。オリジナルの味を業務用バルクで作る場合は、1味6L（2L×3本）から承ります。",
  },
  {
    question:
      "プラントベースアイスやグルテンフリーアイスのOEM受託製造でSoyStoriesの特徴は何ですか？",
    answer:
      "国産米粉を使った独自製法による、なめらかな口どけです。味によって甘酒や白みそなどの発酵素材でコクを出し、乳化剤・安定剤・増粘剤・着色料は使いません。製造は、卵・乳・小麦を持ち込まない福岡市の自社工房。500〜3,000個からの工場が多いなか、1味60個・業務用6Lから作り、全国へお届けします。",
  },
  {
    question: "オリジナルのカップアイスにはいくらかかりますか？",
    answer:
      "定番の味にオリジナルの天面シールを貼るOEM①なら、開発費は0円。100mlカップ1個が税別286円（税込目安309円）です。最小の60個で商品代は税別17,160円（税込18,540円）、これに100サイズの冷凍便送料がかかります。",
  },
  {
    question: "オリジナルの味を開発する場合、試作費はいくらですか？",
    answer:
      "OEM②の初期試作開発費は税別30,000円です。試作2回までの作業費とベースの原材料費を含み、2回目に進んでも追加の開発費はかかりません。別途かかるのは、発送時の梱包資材費（税別200円）と60サイズの冷凍便送料、主役の素材を当社が代わりに仕入れる場合の仕入実費のみです。",
  },
  {
    question: "乳・卵・小麦不使用のアイスやグルテンフリージェラートを製造委託できますか？",
    answer:
      "はい。卵・乳・小麦を持ち込まない福岡市の自社工房で製造します。特定原材料等のうち、工房に持ち込むのはナッツ類のみ。ナッツを使う商品には「ナッツ使用」と明記します。",
  },
  {
    question: "自分たちの果実や茶葉を使う場合、どのくらい原料が必要ですか？",
    answer:
      "1味あたりの目安です。初回試作（カップ6個お届け）は、果実ピューレ・果汁なら約400〜800g、茶葉粉末なら約40〜90g。量産60個（約6L）は、果実ピューレ・果汁で約1.8〜3.2kg、茶葉粉末で約180〜360gです。",
  },
  {
    question: "カップの丸シールと食品表示は誰が用意しますか？",
    answer:
      "フタに貼る天面シール（直径72mmの円形）は、お客様にご用意をお願いしています。側面の法定一括表示ラベルは、SoyStoriesが作成して貼付します。",
  },
  {
    question: "全国に配送できますか？初回納品まで何日かかりますか？",
    answer:
      "福岡市の自社工房から、ヤマト運輸のクール冷凍便で全国へお届けします。初回のご提案は通常2〜3営業日以内。ご相談から初回量産品のお届けまでは、最短で約1か月です。",
  },
  {
    question: "試作開発費と量産代金はいつ支払いますか？",
    answer:
      "どちらも納品月の月末締め、翌月末払いです。請求書をお送りしますので、銀行振込でお支払いください。",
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
  ["最小ロット", "500〜3,000個程度から", "100mlカップは1味60個、2Lバルクは1味6Lから"],
  ["カップ資材", "特注の印刷カップが必要な場合あり", "無地の白い100mlカップ＋フタに貼る丸シール"],
  [
    "アレルゲン管理",
    "乳・卵・小麦を扱う共用ラインの場合あり",
    "卵・乳・小麦の持ち込みなし（特定原材料等の持ち込みはナッツ類のみ）",
  ],
  [
    "初回開発費",
    "5万〜20万円前後＋版代",
    "定番の味にシールを貼るOEM①は0円、オリジナルの味を作るOEM②は税別30,000円（試作2回までの原材料費込み）",
  ],
  ["お支払い", "前払い等（委託先により異なる）", "納品月末締め・翌月末払い（請求書・銀行振込）"],
  ["初回納期", "2〜4か月前後", "ご相談から初回量産品のお届けまで最短約1か月"],
];

const price = PRICING_CONSTANTS;
const yen = (amount: number) => `税別${amount.toLocaleString("ja-JP")}円`;
const plans = [
  {
    name: "定番A｜業務用バルク",
    lot: "最小4L〜（味の組み合わせ自由）",
    terms: `1L ${yen(price.bulk1LPriceExTax)} ／ 2L ${yen(price.bulk2LPriceExTax)}（初期費0円）`,
    use: "お店のデザートとして、すぐに出したいとき。",
  },
  {
    name: "定番B｜100ml個食カップ",
    lot: `最小${price.cupMinLot}個〜`,
    terms: `1個 ${yen(price.cupBasePriceExTax)}（税込324円・初期費0円）`,
    use: "SoyStoriesのラベルのまま、売店や客室に置きたいとき。",
  },
  {
    name: "OEM①｜オリジナル天面シールのカップ",
    lot: `1味${price.cupMinLot}個単位`,
    terms: `1個 ${yen(price.cupOemPriceExTax)}（税込目安309円・開発費0円）`,
    use: "定番の味に貴店のシールを貼り、客室・売店・店頭で出したいとき。",
  },
  {
    name: "OEM②｜貴店の素材でつくる味",
    lot: `1味6L（2L×3本） または ${price.cupMinLot}個単位`,
    terms: `開発費 税別30,000円（試作2回までの原材料費込み） ／ 量産2L ${yen(price.bulk2LPriceExTax)}・カップ${yen(price.cupOemPriceExTax)}`,
    use: "貴店の果実・お茶・珈琲で、オリジナルの味を作りたいとき。",
  },
];

const sections = [
  ["comparison", "一般的な工場との比較"],
  ["plans", "4つのプランと費用"],
  ["ingredients", "果実・茶葉の必要量"],
  ["labels", "シールと食品表示"],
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

          {/* ファーストビュー（誰が作る何のアイスか＋おいしさ＋価格・最小ロット） */}
          <header className={card}>
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-7">
                <p className="text-brand inline-block rounded-full bg-[#f4f7f1] px-3 py-1 text-xs font-bold">
                  福岡市のスイーツ店「SoyStories」の自社工房製
                </p>
                <h1 className="mt-3 text-xl leading-snug font-bold tracking-tight sm:text-3xl">
                  {title}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-gray-700 sm:text-[15px]">
                  福岡市で営むスイーツ店「SoyStories」が、同じ市内の自社工房で作るヴィーガンアイスです。国産米粉を使った独自製法で、口どけはなめらか。乳脂肪ゼロで、食後の後味も軽やかです。
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-gray-700 sm:text-[15px]">
                  このアイスを、貴店のオリジナル商品としてお作りします（OEM）。
                  <strong>
                    業務用は2L {yen(price.bulk2LPriceExTax)}で6L（3本）から、100mlカップは1個{" "}
                    {yen(price.cupOemPriceExTax)}で60個から。
                  </strong>
                  冷凍便で全国へお届けします。実店舗のないブランドもご相談ください。
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
                  <span className="rounded-lg border border-gray-200 bg-[#fcf9f4] px-2.5 py-1">
                    乳・卵・小麦・白砂糖不使用
                  </span>
                  <span className="rounded-lg border border-gray-200 bg-[#fcf9f4] px-2.5 py-1">
                    直売店のGoogle評価 ★4.7（270件以上）
                  </span>
                  <span className="rounded-lg border border-gray-200 bg-[#fcf9f4] px-2.5 py-1">
                    HappyCow ★5.0
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-gray-600">
                  ※Googleの評価は、アイス以外のメニューも含めたお店全体のものです。HappyCowは、ヴィーガン対応のお店を探せる世界的な口コミサイトです。
                </p>
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <Link
                    href="/oem#contact-form"
                    className="bg-cta hover:bg-cta-hover rounded-full px-5 py-2.5 text-center text-sm font-bold text-white transition-colors"
                  >
                    無料相談・6個サンプルの申込 →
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
                      alt="SoyStoriesの自社工房で作る植物性クラフトアイスの一覧"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                  <p className="border-t border-gray-100 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-gray-600">
                    国産豆乳がベースの植物性アイス。味によって、甘酒や白みそなどの発酵素材でコクを出しています。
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
            <h2 className={heading}>一般的なアイスOEM工場との比較</h2>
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
                    SoyStoriesの自社工房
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
            <h2 className={heading}>4つのプランと費用</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-gray-700">
              定番の味をそのまま仕入れる「定番A・B」と、オリジナル商品を作る「OEM①・②」があります。
            </p>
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
            <h2 className={heading}>果実・茶葉の必要量（1味あたりの目安）</h2>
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
                    初回試作（カップ6個お届け）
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
              主役の素材は、お客様にご用意をお願いしています。進め方は素材によって変わるため、個別にご案内します。
            </p>
          </section>

          <section id="labels" className={card}>
            <h2 className={heading}>100mlカップのシールと食品表示</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-[#fcf9f4]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/oem_lid_your_design.jpg"
                    alt="フタにオリジナルの天面シールを貼った100mlカップの見本"
                    fill
                    sizes="(max-width: 640px) 100vw, 420px"
                    className="object-cover"
                  />
                </div>
                <p className="p-3.5 text-xs leading-relaxed text-gray-700">
                  <strong>フタの天面シール（お客様でご用意）</strong>
                  ：直径72mmの正円。印刷データは直径78mmで作り、文字は直径66mmの内側に収めます。素材は耐水フィルム系、のりは−20℃対応の冷凍用をお選びください（冷蔵用は不可）。保護加工は基本的になしがおすすめ。枚数は、各味の発注数＋10枚以上が必要です。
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
                  <strong>側面の食品表示（当社で作成・貼付）</strong>
                  ：名称（氷菓）、原材料名、内容量、保存方法、製造所、アレルゲン、栄養成分を記載します。
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-gray-700">
              お見積りやご検討の段階では、デザインの準備は不要です。正式なご発注のあとに、シールの手配方法をまとめたWebガイドをご案内します。
            </p>
          </section>

          <section id="faq" className={card}>
            <h2 className={heading}>よくある質問</h2>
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
            <h2 className={heading}>無料相談・6個無料サンプル</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-gray-700">
              気になるプランと使いたい素材、おおよその数量をお知らせください。通常2〜3営業日以内に、概算のお見積りをお返しします。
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
