import OemPillar, { pillarCard, pillarHeading, pillarMetadata } from "../components/OemPillar";

const info = {
  path: "/oem/quality",
  label: "ヴィーガンアイスOEMの品質・製法と食品表示・冷凍配送",
  title: "ヴィーガンアイスの品質と製法・食品表示・冷凍配送｜小ロットOEM | SoyStories",
  description:
    "福岡市のスイーツ店「SoyStories」が、同じ市内の自社アイス工房でつくるヴィーガンアイス。乳脂肪ゼロの軽やかな後味と、国産米粉を使ったなめらかな口どけが持ち味です。業務用2Lは税別4,000円で4Lから、100mlカップは税別286円で1味60個から。原料管理、食品表示、送料、納期をまとめました。",
};

export const metadata = pillarMetadata(info);

const sections = [
  ["ingredients", "おいしさと専用工房"],
  ["label", "食品表示とシール"],
  ["shipping", "冷凍便の送料"],
  ["lead-time", "納期・お支払い"],
] as const;

const shippingRates = [
  ["九州・中国", "1,215", "1,771", "2,189", "2,970"],
  ["四国・関西", "1,335", "1,892", "2,310", "3,102"],
  ["中部・北陸", "1,465", "2,024", "2,442", "3,245"],
  ["関東・信越", "1,735", "2,288", "2,706", "3,542"],
  ["東北", "2,035", "2,596", "3,014", "3,872"],
  ["北海道", "2,615", "3,168", "3,586", "4,510"],
  ["沖縄", "1,595", "2,486", "3,234", "4,158"],
];

const faq = [
  {
    question: "使いたい素材を送る前に、書類の提出は必要ですか？",
    answer:
      "特別な書類は要りません。まずは使いたい素材と、その状態をお知らせください。内容を確認し、進め方をご案内します。",
  },
  {
    question: "100mlカップの食品表示とシールは、誰が用意しますか？",
    answer:
      "カップ側面の食品表示ラベルは、SoyStoriesが作成して貼ります。ふたに貼る天面シールは、貴店でご用意ください。仕上がりは直径72mmの正円、塗り足し込みで直径78mm、文字やロゴは直径66mm以内が目安です。素材は耐水フィルム系、糊は−20℃対応の冷凍用をおすすめします。表面の保護加工は基本的に要りません。",
  },
  {
    question: "冷凍便の送料はいくらですか？",
    answer:
      "福岡発のヤマト冷凍便で、お届け先とサイズによって変わります。たとえば関東・信越なら、無料サンプル（60サイズ・着払い）の送料が税込1,735円。本注文は梱包資材費込みで、80サイズ2,288円、100サイズ2,706円、120サイズ3,542円です。",
  },
  {
    question: "小ロットOEMの初回納品には、どのくらいかかりますか？",
    answer: "ご相談から最短で約1か月です。最初のご提案は、通常2〜3営業日以内にお送りします。",
  },
];

export default function QualityPage() {
  return (
    <OemPillar
      info={info}
      sections={sections}
      faq={faq}
      secondary={{ href: "/oem/compare", label: "業務用ヴィーガンアイスの選び方を見る" }}
      ctaText="使いたい素材、ご希望の納品時期、カップか業務用2Lかをお知らせください。"
    >
      <section id="ingredients" className={pillarCard}>
        <h2 className={pillarHeading}>軽やかな後味と、なめらかな口どけ</h2>
        <p className="mt-4 leading-relaxed">
          土台は国産豆乳。乳脂肪ゼロなので、食後の後味が軽やかです。国産米粉を使った独自製法で、氷っぽさのないなめらかな口どけに仕上げています。味によっては甘酒や白みそも使い、発酵素材ならではのコクを加えます。
        </p>
        <h3 className="mt-6 font-bold">卵・乳・小麦を持ち込まない専用工房</h3>
        <p className="mt-2 leading-relaxed">
          つくっているのは、福岡市にある自社のアイス専用工房です。定番11種は、すべて乳・卵・小麦・白砂糖不使用。アレルギー表示の対象品目のうち、工房に持ち込むのはナッツ類だけです。ナッツを使う商品には「ナッツ使用」と明記します。
        </p>
        <h3 className="mt-6 font-bold">貴店の素材を使う場合</h3>
        <p className="mt-2 leading-relaxed">{faq[0].answer}</p>
      </section>

      <section id="label" className={pillarCard}>
        <h2 className={pillarHeading}>100mlカップの食品表示とシール</h2>
        <dl className="mt-4 space-y-4">
          <div>
            <dt className="font-bold">側面の食品表示ラベル</dt>
            <dd className="mt-1 leading-relaxed">
              SoyStoriesが作成し、カップに貼ってお届けします。
            </dd>
          </div>
          <div>
            <dt className="font-bold">ふたに貼る天面シール</dt>
            <dd className="mt-1 leading-relaxed">
              定番の味を貴店のデザインで販売するプランでは、シールのデザインと印刷を貴店でお願いしています。サイズや素材の目安は、下の「よくある質問」をご覧ください。
            </dd>
          </div>
        </dl>
      </section>

      <section id="shipping" className={pillarCard}>
        <h2 className={pillarHeading}>全国への冷凍配送と送料</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <caption className="mb-2 text-left">
              福岡発・ヤマト冷凍便の送料（税込）。60サイズは無料サンプル用の着払い料金、80〜120サイズは本注文用で梱包資材費込み。
            </caption>
            <thead className="bg-[#f7f3ec]">
              <tr>
                <th scope="col" className="p-3">
                  お届け先
                </th>
                {[
                  "60（サンプル・着払い）",
                  "80（〜4L）",
                  "100（〜10L／カップ60〜120個）",
                  "120（〜12L）",
                ].map((size) => (
                  <th key={size} scope="col" className="p-3 text-right">
                    {size}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {shippingRates.map(([region, ...rates]) => (
                <tr key={region}>
                  <th scope="row" className="p-3">
                    {region}
                  </th>
                  {rates.map((rate) => (
                    <td key={rate} className="p-3 text-right tabular-nums">
                      {rate}円
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="lead-time" className={pillarCard}>
        <h2 className={pillarHeading}>納期・価格・お支払い</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
          <li>無料サンプルは、原則お申し込みの翌日に発送。</li>
          <li>定番の味の卸は、ご注文から5営業日前後で発送します。</li>
          <li>
            OEM（貴店オリジナル商品の製造）は、通常2〜3営業日以内に最初のご提案。初回のお届けまでは、ご相談から最短で約1か月です。
          </li>
          <li>
            業務用2Lバルクは税別4,000円（税込4,320円）、最小4Lから。必要な時に、その都度ご注文ください。
          </li>
          <li>卸のお支払いは、納品月末締め・翌月末払いの銀行振込です。</li>
        </ul>
      </section>
    </OemPillar>
  );
}
