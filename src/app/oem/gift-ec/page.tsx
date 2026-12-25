import OemPillar, { pillarCard, pillarHeading, pillarMetadata } from "../components/OemPillar";

const info = {
  path: "/oem/gift-ec",
  label: "EC・ギフト・ウェディング向けアイスOEM",
  title: "EC・ギフト・オリジナルブランド向け植物性アイスOEM(60個・6L〜製造委託) | SoyStories",
  description:
    "福岡市のスイーツ店「SoyStories」が、市内の自社工房で作るヴィーガンアイス(乳・卵を使わない植物性のアイス)です。乳脂肪ゼロの軽い後味と、国産米粉によるなめらかな口どけ。ネット販売やギフト、結婚式向けの100mlカップを1個税別286円・1味60個から製造し、全国へ冷凍でお届けします。",
};

export const metadata = pillarMetadata(info);

const sections = [
  ["plans", "EC・ギフト・結婚式の小ロット製造"],
  ["label", "フタのシールと側面の食品表示"],
  ["storage", "家族向けギフトの原材料"],
] as const;

const faq = [
  {
    question: "ヴィーガンアイスのギフトを何個から製造委託できますか？",
    answer:
      "100mlカップは1味60個からです。定番の味にオリジナルのシールを貼る場合、開発費は0円、1個税別286円(税込目安309円)。1味120個をおすすめしています。",
  },
  {
    question: "カップ側面の食品表示は誰が用意しますか？",
    answer:
      "SoyStoriesが作成し、カップに貼ります。記載するのは名称(氷菓)、原材料名、栄養成分、製造所などです。フタに貼るシールは、直径72mmの円形で印刷したものをご用意ください。",
  },
  {
    question: "子どものいる家庭向けに原材料を確認できますか？",
    answer:
      "はい。味ごとの原材料をご案内します。乳・卵・小麦を持ち込まない専用工房で製造していますが、ナッツ類は同じ工房で扱っています。贈り先の食事条件に合わせて味をお選びください。",
  },
  {
    question: "結婚式用にオリジナルの味を開発できますか？",
    answer:
      "はい。開発費は税別30,000円で、試作2回までの原材料費を含みます。試作品の送料と梱包費は別途かかります。100mlカップは1個税別286円で、1味60個から製造します。ご相談の際に、式の日程と必要数をお知らせください。",
  },
];

export default function GiftEcOemPage() {
  return (
    <OemPillar
      info={info}
      sections={sections}
      faq={faq}
      secondary={{ href: "/#contact-form", label: "無料サンプルを申し込む" }}
      ctaText="ネット販売の開始日や結婚式の日程、1セットの味数とカップ数、希望納品数をお知らせください。"
    >
      <section id="plans" className={pillarCard}>
        <h2 className={pillarHeading}>EC・ギフト・結婚式の小ロット製造</h2>
        <div className="mt-5">
          <h3 className="text-brand font-bold">ネット販売・季節限定ギフト(実店舗なしもOK)</h3>
          <p className="mt-2 leading-relaxed">
            乳脂肪ゼロの軽い後味と、国産米粉を使った独自製法のなめらかな口どけ。定番11種類は、すべて乳・卵・小麦・白砂糖不使用です。
          </p>
          <p className="mt-2 leading-relaxed">
            味を選び、フタにオリジナルのシールを貼る100mlカップは、開発費0円。1個税別286円(税込目安309円)で、1味60個から製造します(120個推奨)。実店舗のないブランドや個人の企画も承ります。
          </p>
        </div>
        <div className="mt-5">
          <h3 className="text-brand font-bold">結婚式・イベントのデザートとオリジナルの味</h3>
          <p className="mt-2 leading-relaxed">
            お一人ずつ配るカップには、式のデザインを使ったシールを貼れます。披露宴の皿盛りには、業務用の2L容器をお使いください。
          </p>
          <p className="mt-2 leading-relaxed">
            お好きな素材で新しい味を作る場合、開発費は税別30,000円です。試作2回までの原材料費を含み、試作品の送料と梱包費は別途かかります。製造は1味につき、100mlカップが60個から、2L容器が3本(計6L)から。
          </p>
        </div>
      </section>

      <section id="label" className={pillarCard}>
        <h2 className={pillarHeading}>フタのシールと側面の食品表示</h2>
        <p className="mt-3 leading-relaxed">
          ご用意いただくのは、フタに貼る円形の印刷済みシールです。名称(氷菓)や原材料名、栄養成分、製造所などを記した側面の食品表示は、SoyStoriesが作成してカップに貼ります。
        </p>
      </section>

      <section id="storage" className={pillarCard}>
        <h2 className={pillarHeading}>家族向けギフトの原材料</h2>
        <p className="mt-3 leading-relaxed">
          乳・卵・小麦を持ち込まない専用工房で製造しています。ナッツ類は同じ工房で扱います。お子さまのいるご家庭へのギフトは、味ごとの原材料を確かめてから詰め合わせをお選びください。
        </p>
      </section>
    </OemPillar>
  );
}
