import OemPillar, { pillarCard, pillarHeading, pillarMetadata } from "../components/OemPillar";

const info = {
  path: "/oem/regional",
  label: "ご当地食材・農産物のアイスOEM",
  title: "ご当地食材・農産物の植物性アイスOEM（6L・60個〜）｜農園・道の駅・ホテル向け | SoyStories",
  description:
    "福岡市のスイーツ店「SoyStories」が、地元の果実や茶葉、規格外の農産物を市内の自社工房で植物性アイスに仕立てます。乳脂肪ゼロの軽い後味と、国産米粉を使ったなめらかな口どけ。乳・卵・小麦は使いません。100mlカップは1味60個から（1個 税別286円）、業務用2Lバルクは1味6Lから（1本 税別4,000円）。直売所のない生産者様もご相談ください。全国へ冷凍便でお届けします。",
};

export const metadata = pillarMetadata(info);

const sections = [
  {
    id: "ingredients",
    heading: "果実・茶葉・酒粕でつくるご当地アイス",
    paragraphs: [
      "地元の果実、茶葉、酒粕、焙煎した穀物。素材の風味を活かしたアイスを試作します。形や大きさが出荷規格に合わない農産物も、加工用の原料としてご相談ください。",
      "道の駅や観光農園ならお土産のカップに、ホテルなら食後のデザートに。自治体の特産品づくりにもお使いください。乳・卵・小麦を使わない植物性のアイスなので、国内の観光客はもちろん、ヴィーガンの方や小麦を避けている海外からのお客様にもご案内できます。",
    ],
  },
  {
    id: "intake",
    heading: "お預かりできる原料",
    paragraphs: [
      "工房に乳・卵・小麦を持ち込まないため、お預かりするのはこれらを含まない原料に限ります。形態は、アイスに混ぜやすいピューレ、粉末、ペーストがおすすめです。",
      "事前の書類は要りません。まずは原料の形態と数量、ご用意できる時期をお知らせください。",
    ],
  },
  {
    id: "production",
    heading: "開発費と最小ロット",
    paragraphs: [
      "開発費は税別30,000円。試作2回までの原材料費を含みます（試作品の送料と梱包費は別途）。試作品で味と食感を確かめ、仕様を決めてから量産に進みます。",
      "販売用の100mlカップは1味60個から（1個 税別286円）、店内で出す2Lバルクは1味6L（3本）から（1本 税別4,000円）。カップのフタには、特産品名などを入れたオリジナルシールを貼れます。",
    ],
  },
];

const faq = [
  {
    question: "道の駅や観光農園で販売するご当地アイスは何個から作れますか？",
    answer: "100mlカップは1味60個から、2Lバルクは1味6L（3本）から製造します。",
  },
  {
    question: "規格外の果実をアイスに加工できますか？",
    answer:
      "はい、ご相談ください。乳・卵・小麦を含まない原料であることが条件です。果実は、ピューレなどに加工した状態をおすすめしています。",
  },
  {
    question: "原料を支給する前に何を用意しますか？",
    answer:
      "事前の書類は要りません。使いたい素材の形態（ピューレ・粉末・ペーストなど）とご希望の数量をお知らせください。進め方をご案内します。",
  },
  {
    question: "オリジナルの試作開発費はいくらですか？",
    answer:
      "税別30,000円です。試作2回までの原材料費を含みます（試作品の送料と梱包費は別途）。試作品で味と食感を確かめてから、量産の仕様を決めます。",
  },
  {
    question: "カップに地域名や商品名を入れられますか？",
    answer: "はい。フタに貼るシールのデザインは自由です。印刷したシールを貴店でご用意ください。",
  },
];

export default function RegionalOemPage() {
  return (
    <OemPillar
      info={info}
      sections={sections.map(({ id, heading }) => [id, heading])}
      faq={faq}
      secondary={{ href: "/oem/guide", label: "原料量・シール仕様のガイドを見る" }}
      ctaText="原料の種類と加工形態、販売先、ご希望の数量と納期をお知らせください。"
    >
      {sections.map(({ id, heading, paragraphs }) => (
        <section key={id} id={id} className={pillarCard}>
          <h2 className={pillarHeading}>{heading}</h2>
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </OemPillar>
  );
}
