import OemPillar, { pillarCard, pillarHeading, pillarMetadata } from "../components/OemPillar";

const info = {
  path: "/oem/cost",
  label: "アイスOEMの費用と最小ロット",
  title: "アイスOEMの費用・小ロット相場と総額シミュレーション（開発費0円・60個〜） | SoyStories",
  description:
    "福岡市のスイーツ店「SoyStories」が、市内の自社工房でつくるヴィーガンアイスのOEM費用をまとめました。乳脂肪ゼロの軽い後味と、国産米粉を使ったなめらかな口どけ。定番の味にオリジナルシールを貼るカップは開発費0円、1味60個から（1個 税別286円）。貴店の素材でつくる味は、開発費 税別3万円（試作2回までの原材料費込み）、カップ60個または業務用6Lから。全国へ冷凍便でお届けします。",
};

export const metadata = pillarMetadata(info);

const sections = [
  ["pricing", "プラン別の費用と最小ロット"],
  ["simulation", "初回総額と粗利の目安"],
  ["estimate", "1人前の原価と別途費用"],
  ["timeline", "サンプルから初回納品まで"],
] as const;

const plans = [
  [
    "プラン① 定番の味＋オリジナルシールのカップ（シールは貴店でご手配）",
    "0円",
    "100mlカップ1味60個〜（税別286円／個）",
  ],
  [
    "プラン② 貴店の素材でつくる味",
    "税別30,000円（試作2回までの原材料費込み。試作品の送料と梱包費は別途）",
    "2Lバルク1味6L（3本）〜（2L税別4,000円）、または100mlカップ1味60個〜（税別286円／個）",
  ],
  ["定番の味の卸 業務用2Lバルク", "0円", "最小4L（2L×2本）〜（2L税別4,000円／税込4,320円）"],
];

const faq = [
  {
    question: "開発費0円でオリジナルのカップを作れますか？シールの印刷もお願いできますか？",
    answer:
      "はい。定番11種類から味を選び、フタに貴店オリジナルのシールを貼るカップは開発費0円です。1個 税別286円（税込 約309円）、1つの味につき60個から承ります。シールのデザインと印刷は、貴店でご手配をお願いしております。",
  },
  {
    question: "オリジナルのヴィーガンアイスの開発費とロットは？",
    answer:
      "開発費は税別30,000円。試作2回までの作業費と、ベースの原材料費を含みます。試作品の梱包資材とクール便の送料は、その都度実費です。量産は100mlカップなら1味60個、2Lバルクなら1味6L（3本）から承ります。",
  },
  {
    question: "一般的なアイスOEM工場の最小ロット・費用相場とどう違いますか？",
    answer:
      "一般的な乳製品アイスのOEM工場では、1味あたり500〜3,000個以上、初期費用10〜50万円ほどが目安です。当社は小ロット専門の工房なので、1味60個（100mlカップ）または6L（2Lバルク×3本）から始められます。開発費は、定番の味にオリジナルシールを貼るカップが0円、貴店の素材でつくる味が税別30,000円です。",
  },
  {
    question: "定番の2Lバルクは1人前いくらですか？",
    answer:
      "2Lバルクは1本税別4,000円（税込4,320円）。30〜40人前に分けると、商品代のみで1人前約108〜144円（税込）が目安です。送料やトッピング代は別途ご計算ください。",
  },
  {
    question: "開発費と商品代以外にどんな費用がかかりますか？",
    answer:
      "冷凍便の送料がかかります。カップはフタに貼るシールの印刷費、プラン②は試作品の送料と梱包費も必要です。送料は、お届け先や荷物のサイズによって変わります。",
  },
  {
    question: "定番の2Lバルクに定期発注の条件はありますか？",
    answer:
      "ありません。必要なときに、最小4L（2L×2本）から発注できます。請求書払いは納品月の月末締め・翌月末払いです。",
  },
];

const flow = [
  "無料サンプルのお申し込み。原則として翌日に発送します。",
  "味、容器、数量、お届け先、希望納期のご相談。",
  "貴店の素材でつくる場合は、試作品で味と食感を確認。",
  "決まった仕様と数量で製造。",
  "福岡市の自社工房から、ヤマト冷凍便で納品。",
];

export default function CostOemPage() {
  return (
    <OemPillar
      info={info}
      sections={sections}
      faq={faq}
      secondary={{ href: "/#contact-form", label: "無料サンプルを申し込む" }}
      ctaText="ご希望のプラン、容器、数量、お届け先をお知らせください。送料なども含めてお見積もりします。"
    >
      <section id="pricing" className={pillarCard}>
        <h2 className={pillarHeading}>プラン別の費用と最小ロット</h2>
        <table className="mt-4 w-full table-fixed text-left text-xs leading-relaxed sm:text-sm">
          <caption className="pb-3 text-left">
            オリジナルのカップ、貴店の素材でつくる味、定番の業務用バルクの比較
          </caption>
          <thead className="bg-[#f7f3ec]">
            <tr>
              <th scope="col" className="w-[38%] p-2 sm:p-3">
                プラン
              </th>
              <th scope="col" className="p-2 sm:p-3">
                初期開発費
              </th>
              <th scope="col" className="p-2 sm:p-3">
                最小ロット
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {plans.map(([name, fee, lot]) => (
              <tr key={name} className="align-top">
                <th scope="row" className="p-2 sm:p-3">
                  {name}
                </th>
                <td className="p-2 sm:p-3">{fee}</td>
                <td className="p-2 sm:p-3">{lot}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="simulation" className={pillarCard}>
        <h2 className={pillarHeading}>初回総額と粗利の目安</h2>
        <p className="mt-3 leading-relaxed">
          販売価格は自由に決められます。当社の参考価格は1カップ600円前後。カップは120個までヤマト冷凍便の100サイズ1箱に収まるので、60個より120個のほうが1個あたりの送料を抑えられます。
        </p>
        <table className="mt-4 w-full text-left text-xs leading-relaxed sm:text-sm">
          <caption className="pb-3 text-left">
            初回の開発費と商品代の目安（冷凍便の送料とシールの印刷費は別途。粗利は商品代のみで計算）
          </caption>
          <thead className="bg-[#f7f3ec]">
            <tr>
              <th scope="col" className="p-2 sm:p-3">
                注文例
              </th>
              <th scope="col" className="p-2 sm:p-3">
                初期開発費
              </th>
              <th scope="col" className="p-2 sm:p-3">
                商品代（税別）
              </th>
              <th scope="col" className="p-2 sm:p-3">
                1個600円で販売した場合の売上・備考
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <tr className="align-top">
              <th scope="row" className="p-2 sm:p-3">
                プラン① オリジナルシールのカップ 60個（1味）
              </th>
              <td className="p-2 sm:p-3">0円</td>
              <td className="p-2 sm:p-3">17,160円（@286円）</td>
              <td className="p-2 sm:p-3">36,000円（粗利目安 約52%）</td>
            </tr>
            <tr className="align-top">
              <th scope="row" className="p-2 sm:p-3">
                プラン① オリジナルシールのカップ 120個（2味×60個）
              </th>
              <td className="p-2 sm:p-3">0円</td>
              <td className="p-2 sm:p-3">34,320円（@286円）</td>
              <td className="p-2 sm:p-3">72,000円（送料は1箱分）</td>
            </tr>
            <tr className="align-top">
              <th scope="row" className="p-2 sm:p-3">
                プラン② 貴店の素材でつくる味 カップ60個
              </th>
              <td className="p-2 sm:p-3">30,000円</td>
              <td className="p-2 sm:p-3">17,160円（@286円）</td>
              <td className="p-2 sm:p-3">36,000円（2回目以降は開発費なし）</td>
            </tr>
            <tr className="align-top">
              <th scope="row" className="p-2 sm:p-3">
                プラン② 貴店の素材でつくる味 2Lバルク6L（3本）
              </th>
              <td className="p-2 sm:p-3">30,000円</td>
              <td className="p-2 sm:p-3">12,000円（@4,000円）</td>
              <td className="p-2 sm:p-3">約90〜120人前（皿盛り・パフェ用）</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section id="estimate" className={pillarCard}>
        <h2 className={pillarHeading}>1人前の原価と別途費用</h2>
        <p className="mt-3 leading-relaxed">
          定番の2Lバルクは1本税別4,000円（税込4,320円）。30〜40人前に分けると、商品代のみで1人前約108〜144円（税込）が目安です。最小注文の4L（2L×2本）なら、商品代は税別8,000円（税込8,640円）。送料は別途かかります。定期発注の条件はなく、請求書払いは納品月の月末締め・翌月末払いです。
        </p>
        <p className="mt-3 leading-relaxed">
          OEMの初回費用は、開発費と商品代に冷凍便の送料を足した金額です。カップの場合はシールの印刷費、貴店の素材でつくる場合は試作品の送料と梱包費も加わります。主役の素材を当社で仕入れるときは、その仕入れ代も実費で申し受けます。シールは、印刷したものを貴店でご用意ください。
        </p>
      </section>

      <section id="timeline" className={pillarCard}>
        <h2 className={pillarHeading}>サンプルから初回納品まで</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed">
          {flow.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
    </OemPillar>
  );
}
