import OemPillar, { pillarCard, pillarHeading, pillarMetadata } from "../components/OemPillar";

const info = {
  path: "/oem/compare",
  label: "プラントベースアイスと乳製品アイスの違い・選び方",
  title:
    "プラントベース（植物性・ヴィーガン）アイスと乳製品アイスの違い・選び方｜小ロットOEM・製造委託 | SoyStories",
  description:
    "福岡市のスイーツ店「SoyStories」が、同じ市内の自社アイス工房でつくるヴィーガンアイス。乳製品アイスとの違いを、後味、口どけ、コク、原料管理の4点でまとめました。業務用2Lは税別4,000円で4Lから、100mlカップは税別286円で1味60個から。飲食店・ホテル・カフェ・農園など、業態別の選び方もご紹介します。",
};

export const metadata = pillarMetadata(info);

const sections = [
  ["differences", "乳製品アイスとの違い"],
  ["selection", "業態別の選び方"],
  ["orders", "価格・最小ロット"],
] as const;

const selection = [
  ["飲食店", "皿盛りのデザート", "個包装のデザート", "コースやお店の食材に合わせた味"],
  [
    "ホテル・旅館",
    "ビュッフェやレストラン",
    "客室や売店での個包装",
    "地域の食材を生かした、宿だけの味",
  ],
  [
    "カフェ・ベーカリー",
    "ドリンクや焼き菓子に添えて",
    "テイクアウトや物販",
    "自家焙煎のコーヒーや茶葉を使った味",
  ],
  [
    "農園・EC・ブランド（店舗がなくても可）",
    "イベントやケータリング",
    "直売所・EC・ギフト",
    "収穫した果実や特産品を生かした味",
  ],
];

const faq = [
  {
    question: "ヴィーガンアイスと乳製品アイスは、後味がどう違いますか？",
    answer:
      "SoyStoriesのアイスは国産豆乳を使い、乳脂肪ゼロ。食後に油分が残りにくく、後味が軽やかです。",
  },
  {
    question: "国産米粉を使ったアイスは、どんな食感ですか？",
    answer:
      "氷っぽいシャリシャリ感のない、なめらかな口どけです。国産米粉を使った独自製法で仕上げています。冷凍庫を開け閉めして出し入れしても、なめらかさが続きます。",
  },
  {
    question: "専用工房では、原料をどう管理していますか？",
    answer:
      "卵・乳・小麦は工房に持ち込みません。白砂糖も不使用です。アレルギー表示の対象品目のうち、持ち込むのはナッツ類だけ。ナッツを使う商品には「ナッツ使用」と明記します。",
  },
  {
    question: "業務用2Lと100mlカップは、それぞれどのくらいから注文できますか？",
    answer:
      "業務用2Lバルクは、合計4Lから。定番11種から選び、貴店のシールを貼る100mlカップは、1味60個からです。カップは120個をおすすめしています。",
  },
  {
    question: "オリジナルの味は、カップと業務用2Lの両方で注文できますか？",
    answer:
      "はい、どちらでもお作りします。開発費は税別30,000円で、試作2回までの原材料費込み。試作品の送料と梱包費は別途かかります。",
  },
  {
    question: "プラントベースアイスの小ロットOEMで、SoyStoriesの特徴は何ですか？",
    answer:
      "福岡市にある、卵・乳・小麦を持ち込まない専用工房でつくっています。国産米粉を使った独自製法で、乳化剤・安定剤・増粘剤・着色料は使いません。定番11種に貴店のシールを貼るカップは、開発費0円、1味60個から。貴店の素材でつくる味は、開発費が税別30,000円（試作2回まで・ベース原材料費込み）、1味につきカップ60個または業務用6L（2L×3本）から。全国へ冷凍便でお届けします。",
  },
];

export default function ComparePage() {
  return (
    <OemPillar
      info={info}
      sections={sections}
      faq={faq}
      secondary={{ href: "/oem/quality", label: "品質・食品表示・冷凍配送を見る" }}
      ctaText="お店での出し方、予定の数量、つくりたい味をお知らせください。"
    >
      <section id="differences" className={pillarCard}>
        <h2 className={pillarHeading}>乳製品アイスと比べる4つのポイント</h2>
        <p className="mt-4 leading-relaxed">
          後味、口どけ、コク、原料管理。この4つを比べると、お店のメニューに合うアイスが選びやすくなります。
        </p>
        <dl className="mt-4 space-y-4">
          <div>
            <dt className="font-bold">乳脂肪ゼロの軽やかな後味</dt>
            <dd className="mt-1 leading-relaxed">{faq[0].answer}</dd>
          </div>
          <div>
            <dt className="font-bold">氷っぽさのない、なめらかな口どけ</dt>
            <dd className="mt-1 leading-relaxed">{faq[1].answer}</dd>
          </div>
          <div>
            <dt className="font-bold">甘酒や白みその、発酵素材のコク</dt>
            <dd className="mt-1 leading-relaxed">
              味によって甘酒や白みそを使い分けています。乳製品を使わなくても、うまみとコクのある味わいです。
            </dd>
          </div>
          <div>
            <dt className="font-bold">専用工房での製造と、お店での実績</dt>
            <dd className="mt-1 leading-relaxed">
              {faq[2].answer}
              このアイスは、福岡市で営むスイーツ店「SoyStories」でもお出ししています。お店の評価は、Googleマップで★4.7（270件以上・アイス以外のメニューも含めたお店全体の評価）。ヴィーガン対応のお店を探せる世界的な口コミサイト「HappyCow」では★5.0です。
            </dd>
          </div>
        </dl>
      </section>

      <section id="selection" className={pillarCard}>
        <h2 className={pillarHeading}>業態別・業務用ヴィーガンアイスの選び方</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <caption className="mb-2 text-left">業態ごとの出し方・売り方の例</caption>
            <thead className="bg-[#f7f3ec]">
              <tr>
                {["業態", "業務用2L（4L〜）", "100mlカップ（1味60個〜）", "オリジナルの味"].map(
                  (heading) => (
                    <th key={heading} scope="col" className="p-3">
                      {heading}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {selection.map(([business, bulk, cup, custom]) => (
                <tr key={business} className="align-top">
                  <th scope="row" className="p-3 whitespace-nowrap">
                    {business}
                  </th>
                  <td className="p-3">{bulk}</td>
                  <td className="p-3">{cup}</td>
                  <td className="p-3">{custom}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="orders" className={pillarCard}>
        <h2 className={pillarHeading}>卸・OEMの価格と最小ロット</h2>
        <dl className="mt-4 space-y-4">
          <div>
            <dt className="font-bold">定番の味を業務用2Lで仕入れる</dt>
            <dd className="mt-1 leading-relaxed">
              2Lあたり税別4,000円（税込4,320円）、最小4Lから。定期発注の縛りはありません。
            </dd>
          </div>
          <div>
            <dt className="font-bold">OEMプラン① 定番の味に、貴店のシールを貼る</dt>
            <dd className="mt-1 leading-relaxed">
              開発費は0円。100mlカップ1個あたり税別286円（税込目安309円）で、1味60個から（120個推奨）。ふたに貼るシールのデザインと印刷は、貴店でご手配ください。
            </dd>
          </div>
          <div>
            <dt className="font-bold">OEMプラン② 貴店の素材で、新しい味をつくる</dt>
            <dd className="mt-1 leading-relaxed">
              開発費は税別30,000円。試作2回までの原材料費込みで、1回につきカップ6個をお届けします（試作品の送料と梱包費は別途）。本製造は1味あたり100mlカップ60個から（120個推奨）、業務用なら2L×3本の6Lからです。
            </dd>
          </div>
        </dl>
      </section>
    </OemPillar>
  );
}
