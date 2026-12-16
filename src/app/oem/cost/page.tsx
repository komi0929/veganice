import OemPillar, { pillarCard, pillarHeading, pillarMetadata } from "../components/OemPillar";

const info = {
  path: "/oem/cost",
  label: "アイスOEMの費用と最小ロット",
  title: "アイスOEMの費用・小ロット相場と総額シミュレーション（開発費0円・60個〜） | SoyStories",
  description:
    "小ロットのアイスOEM（プラントベース・ヴィーガン対応）の費用・最小ロット・総額目安を実数値で解説。定番11種のオリジナルロゴカップは開発費0円・60個〜（税別286円／個）、ご指定食材からの専用開発は初期試作開発費税別3万円（最大2回試作・ベース原材料費込）で60個／6Lバルクから全国へお届けします。",
};

export const metadata = pillarMetadata(info);

const sections = [
  ["pricing", "プラン別の費用と最小ロット"],
  ["simulation", "60個・120個・6Lの初回総額と粗利目安"],
  ["estimate", "1食あたりの原価と別途費用"],
  ["timeline", "サンプルから初回納品まで"],
] as const;

const plans = [
  [
    "プラン① 定番11種＋オリジナルロゴの天面丸シール（φ72mm・お客様ご手配）",
    "0円",
    "100mlカップ1味60個〜（税別286円／個 ※通常300円からシール代分・税込15円引）",
  ],
  [
    "プラン② こだわりの素材でオリジナルの味を開発",
    "税別30,000円（最大2回試作・ベース原材料費込）＋試作便実費",
    "2Lバルク1味6L（3本）〜（2L税別4,000円）、または100mlカップ1味60個〜（税別286円／個）",
  ],
  ["定番卸 業務用2Lバルク", "0円", "最小4L（2L×2本）〜（2L税別4,000円／税込4,320円）"],
];

const faq = [
  {
    question: "開発費0円でロゴ入りアイスを作れますか？シールの印刷もお願いできますか？",
    answer:
      "定番11種から味を選び、天面にオリジナルロゴを入れた正円φ72mmのシールを貼るプランは開発費0円です。天面シールのデザイン制作・印刷手配は弊社では行っておらずお客様側でのご用意となりますが、そのぶん通常の定番カップ（税別300円／税込324円）からシール代分（税込15円／個）をお値引きした税別286円（税込目安309円／個・1味60個〜）で承ります。",
  },
  {
    question: "オリジナルのヴィーガンアイスの開発費とロットは？",
    answer:
      "初期試作開発費は税別30,000円（最大2回までの試作作業費・ベース原材料費込、都度の試作便梱包資材・クール送料は別途実費）です。量産は100mlカップ1味60個、または2Lバルク1味6L（3本）から承ります。",
  },
  {
    question: "一般的なアイスOEM工場の最小ロット・費用相場とどう違いますか？",
    answer:
      "一般的な乳製品アイスOEM工場では1味あたり500〜3,000個以上・初期費10〜50万円規模が目安ですが、当社は小ロット専門の専用工房のため、1味60個（100mlカップ）または6L（2Lバルク×3本）から、開発費0円（ロゴシール貼付）または税別30,000円（専用味開発）で始められます。",
  },
  {
    question: "定番卸の2Lバルクは1人前いくらですか？",
    answer:
      "2Lバルクは1本税別4,000円（税込4,320円）です。1本を30〜40人前に分けると、商品代のみで1人前約108〜144円（税込）が目安です。送料やトッピング代は別途ご計算ください。",
  },
  {
    question: "開発費と商品代以外にどんな費用がかかりますか？",
    answer:
      "冷凍便の送料、カップの天面シールの印刷費、オリジナル開発での試作実費をご確認ください。送料はお届け先や荷物のサイズによって変わります。",
  },
  {
    question: "定番バルク卸に定期発注の条件はありますか？",
    answer:
      "定期発注の条件はありません。最小4L（2L×2本）から発注でき、請求書払いは納品月の月末締め・翌月末払いです。",
  },
];

const flow = [
  "無料サンプルを申し込む。原則としてお申し込みの翌日に発送します。",
  "味、容器、数量、お届け先、希望納期を相談する。",
  "オリジナル開発の場合は試作品で味と食感を確認する。",
  "確定した仕様と数量で製造する。",
  "福岡の専用工房からヤマト冷凍便で納品する。",
];

export default function CostOemPage() {
  return (
    <OemPillar
      info={info}
      sections={sections}
      faq={faq}
      secondary={{ href: "/#contact-form", label: "無料サンプルを申し込む" }}
      ctaText="ご希望のプラン、容器、数量、お届け先をお知らせください。送料などを含めた費用をお見積もりします。"
    >
      <section id="pricing" className={pillarCard}>
        <h2 className={pillarHeading}>アイスOEM・定番卸の費用と最小ロット</h2>
        <table className="mt-4 w-full table-fixed text-left text-xs leading-relaxed sm:text-sm">
          <caption className="pb-3 text-left">
            定番フレーバーで始めるOEM、オリジナル開発、業務用卸の比較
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
        <h2 className={pillarHeading}>小ロットOEMの初回総額・販売シミュレーション目安</h2>
        <p className="mt-3 leading-relaxed">
          卸後の販売価格はお店・ブランド様で自由に設定いただけます（当社での参考価格は1カップ600円前後）。60個〜120個はヤマト冷凍便100サイズ1箱に収まるため、120個まとめてご発注いただくと1個あたりの送料負担を抑えられます。
        </p>
        <table className="mt-4 w-full text-left text-xs leading-relaxed sm:text-sm">
          <caption className="pb-3 text-left">
            商品代・開発費の初回目安（別途クール冷凍便送料・天面シール印刷費）
          </caption>
          <thead className="bg-[#f7f3ec]">
            <tr>
              <th scope="col" className="p-2 sm:p-3">
                構成例
              </th>
              <th scope="col" className="p-2 sm:p-3">
                初期開発費
              </th>
              <th scope="col" className="p-2 sm:p-3">
                商品代（税別）
              </th>
              <th scope="col" className="p-2 sm:p-3">
                売価600円時の売上目安
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <tr className="align-top">
              <th scope="row" className="p-2 sm:p-3">
                プラン① ロゴカップ 60個（1味）
              </th>
              <td className="p-2 sm:p-3">0円</td>
              <td className="p-2 sm:p-3">17,160円（@286円）</td>
              <td className="p-2 sm:p-3">36,000円（粗利目安 約52%）</td>
            </tr>
            <tr className="align-top">
              <th scope="row" className="p-2 sm:p-3">
                プラン① ロゴカップ 120個（2味×60個）
              </th>
              <td className="p-2 sm:p-3">0円</td>
              <td className="p-2 sm:p-3">34,320円（@286円）</td>
              <td className="p-2 sm:p-3">72,000円（送料1箱に集約）</td>
            </tr>
            <tr className="align-top">
              <th scope="row" className="p-2 sm:p-3">
                プラン② 専用味開発＋カップ 60個
              </th>
              <td className="p-2 sm:p-3">30,000円</td>
              <td className="p-2 sm:p-3">17,160円（@286円）</td>
              <td className="p-2 sm:p-3">2回目以降は商品代＋送料のみ</td>
            </tr>
            <tr className="align-top">
              <th scope="row" className="p-2 sm:p-3">
                プラン② 専用味開発＋2Lバルク 6L（3本）
              </th>
              <td className="p-2 sm:p-3">30,000円</td>
              <td className="p-2 sm:p-3">12,000円（@4,000円）</td>
              <td className="p-2 sm:p-3">約90〜120人前（皿盛り・パフェ用）</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section id="estimate" className={pillarCard}>
        <h2 className={pillarHeading}>定番2Lバルクの原価目安と初回費用</h2>
        <p className="mt-3 leading-relaxed">
          定番卸の2Lバルクは1本税別4,000円（税込4,320円）です。1本で目安30〜40人前を取る場合、商品代のみで1人前約108〜144円（税込）が目安です。最小4L（2L×2本）の商品代は税別8,000円（税込8,640円）です。送料は別途、定期発注の条件はなく、請求書払いは納品月の月末締め・翌月末払いです。
        </p>
        <p className="mt-3 leading-relaxed">
          OEMの初回総額を試算する際は、開発費と量産品の商品代に、冷凍便送料、天面シールの印刷費、オリジナル開発の試作発送実費（梱包資材・試作便送料
          ※主役素材を当社で仕入代行する場合は仕入実費）を加えます。カップの天面シールは印刷したものをご支給ください。
        </p>
      </section>

      <section id="timeline" className={pillarCard}>
        <h2 className={pillarHeading}>無料サンプルから初回納品まで</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed">
          {flow.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
    </OemPillar>
  );
}
