import OemPillar, { pillarCard, pillarHeading, pillarMetadata } from "../components/OemPillar";

const info = {
  path: "/oem/quality",
  label: "アイスOEMの品質管理・食品表示・冷凍配送",
  title: "専用工房の原料管理・側面法定表示・冷凍配送ガイド｜アイスOEM | SoyStories",
  description:
    "SoyStoriesのアイスOEMにおける専用工房の原料管理、100mlカップの側面食品表示と天面シール仕様、冷凍保管、ヤマト冷凍便の地域別送料、小ロット製造の納期と支払い条件をご案内します。",
};

export const metadata = pillarMetadata(info);

const sections = [
  ["ingredients", "専用工房と原料管理"],
  ["label", "側面ラベルと天面シール"],
  ["storage", "冷凍保管と在庫管理"],
  ["shipping", "ヤマト冷凍便の送料"],
  ["lead-time", "納期と請求条件"],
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
    question: "支給原料の受け入れに事前の書類提出は必要ですか？",
    answer:
      "特別な事前書類のご用意は不要です。まずは使いたい素材や状態をお知らせいただければ、内容に応じて当社で確認のうえ進め方をご案内します。",
  },
  {
    question: "100mlカップの食品表示はどこに貼り、誰が用意しますか？",
    answer:
      "カップ側面の法定一括表示ラベルはSoyStoriesが作成・貼付します。OEMプラン1では、お客様が天面用のφ72mm丸シールをご支給ください。",
  },
  {
    question: "冷凍保管時の日持ちと廃棄ロスはどうなりますか？",
    answer:
      "冷凍保管で品質が長期間安定して保たれるため、期限切れによる廃棄ロスが出にくい仕様です。",
  },
  {
    question: "冷凍便の送料はいくらですか？",
    answer:
      "福岡発のヤマト冷凍便は、配送先とサイズで変わります。例えば関東・信越は、無料試食サンプル着払い（60サイズ通常料金）が税込1,735円、本注文（契約運賃・梱包資材費込）は80サイズ2,288円、100サイズ2,706円、120サイズ3,542円です。",
  },
  {
    question: "小ロットOEMの初回納品にはどのくらいかかりますか？",
    answer:
      "ご相談への初回提案は通常2〜3営業日以内で、ご相談から初回量産のお届けまでは最短約1か月です。",
  },
];

export default function QualityPage() {
  return (
    <OemPillar
      info={info}
      sections={sections}
      faq={faq}
      secondary={{ href: "/oem/compare", label: "業務用ヴィーガンアイスの選び方を見る" }}
      ctaText="支給予定の原料、希望の納品時期、カップやバルクの希望をお知らせください。"
    >
      <section id="ingredients" className={pillarCard}>
        <h2 className={pillarHeading}>専用工房と支給原料の受け入れ条件</h2>
        <p className="mt-4 leading-relaxed">
          卵・乳・小麦・白砂糖を持ち込まない専用工房で製造しています。特定原材料等のうち工房に持ち込みがあるのはナッツ類のみで、ナッツ使用商品には「ナッツ使用」と明記します。
        </p>
        <p className="mt-3 leading-relaxed">{faq[0].answer}</p>
      </section>

      <section id="label" className={pillarCard}>
        <h2 className={pillarHeading}>100mlカップの側面食品表示と天面シール</h2>
        <dl className="mt-4 space-y-4">
          <div>
            <dt className="font-bold">カップ側面の法定一括表示ラベル</dt>
            <dd className="mt-1 leading-relaxed">SoyStoriesが作成し、カップ側面に貼付します。</dd>
          </div>
          <div>
            <dt className="font-bold">天面のφ72mm丸シール</dt>
            <dd className="mt-1 leading-relaxed">
              OEMプラン1ではお客様が印刷してご支給ください。仕上がりは正円φ72mm、塗り足し込みの直径は78mm、文字・ロゴの安全圏はφ66mm以内です。耐水フィルム系の素材にラミネート加工を施し、冷凍用強粘着の糊を使う仕様を推奨します。
            </dd>
          </div>
        </dl>
      </section>

      <section id="storage" className={pillarCard}>
        <h2 className={pillarHeading}>冷凍での長期保管と在庫管理</h2>
        <p className="mt-4 leading-relaxed">{faq[2].answer}</p>
      </section>

      <section id="shipping" className={pillarCard}>
        <h2 className={pillarHeading}>ヴィーガンアイスの冷凍配送と送料</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <caption className="mb-2 text-left">
              福岡発
              ヤマト冷凍便送料（税込：試食60サイズは着払い通常料金／本注文80・100・120サイズは契約運賃・梱包資材費込）
            </caption>
            <thead className="bg-[#f7f3ec]">
              <tr>
                <th scope="col" className="p-3">
                  配送地域
                </th>
                {["60（着払い）", "80（〜4L）", "100（〜10L/60〜120個）", "120（〜12L）"].map(
                  (size) => (
                    <th key={size} scope="col" className="p-3 text-right">
                      {size}
                    </th>
                  )
                )}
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
        <h2 className={pillarHeading}>小ロット製造の納期と卸の請求条件</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
          <li>通常卸は5営業日前後でヤマト冷凍便にて発送します。</li>
          <li>OEMの初回提案は通常2〜3営業日以内、初回量産のお届けはご相談から最短約1か月です。</li>
          <li>無料サンプルは原則、お申し込みの翌日に発送します。</li>
          <li>
            業務用2Lバルクは税別4,000円（税込4,320円）、最小4L〜。必要な時だけ都度ご注文いただけます。
          </li>
          <li>業務用卸のお支払いは納品月末締め・翌月末払い（銀行振込）です。</li>
        </ul>
      </section>
    </OemPillar>
  );
}
