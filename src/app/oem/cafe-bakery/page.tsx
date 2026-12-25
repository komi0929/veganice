import OemPillar, { pillarCard, pillarHeading, pillarMetadata } from "../components/OemPillar";

const info = {
  path: "/oem/cafe-bakery",
  label: "カフェ・焼き菓子店向けアイスOEM",
  title: "カフェ・焼き菓子店向け植物性アイスOEM・業務用卸(開発費0円〜) | SoyStories",
  description:
    "福岡市のスイーツ店「SoyStories」が、市内の自社工房で作るヴィーガンアイス(乳・卵を使わない植物性のアイス)です。乳脂肪ゼロの軽い後味と、国産米粉によるなめらかな口どけ。業務用2Lは1本税別4,000円で2本から、店名入りにできる100mlカップは税別286円で1味60個から、全国へ冷凍でお届けします。",
};

export const metadata = pillarMetadata(info);

const sections = [
  ["menu", "ワッフルや焼き菓子に合う、軽やかな後味"],
  ["retail", "店名入りの持ち帰りカップ"],
  ["development", "コーヒー・紅茶・果実で作るオリジナルの味"],
] as const;

const faq = [
  {
    question: "ドーナツや焼き菓子に添えるアイスは少量で仕入れられますか？",
    answer:
      "定番の味は、業務用2L容器2本(計4L)から仕入れられます。1本税別4,000円(税込4,320円)で、30〜40人前が目安です。",
  },
  {
    question: "ワッフルやアフォガートと一緒に試食できますか？",
    answer:
      "はい。無料サンプルを、原則としてお申し込みの翌日に発送します。お店のワッフルやエスプレッソと合わせて、香りや甘さのバランスをお確かめください。",
  },
  {
    question: "店名入りのカップを小ロットで販売できますか？",
    answer:
      "はい。定番11種類から味を選び、フタに貴店オリジナルのシールを貼るカップを、開発費0円・1味60個からお作りします。シールのデザインと印刷は貴店でご手配ください。",
  },
  {
    question: "こだわりのコーヒー豆や紅茶でオリジナルの味を作れますか？",
    answer:
      "はい。コーヒー、紅茶、果実などでお作りします。開発費は税別30,000円で、試作2回までの原材料費を含みます。試作品の送料と梱包費は別途かかります。",
  },
  {
    question: "オリジナルの味を店内提供用の2L容器で発注できますか？",
    answer: "はい。2L容器は1本税別4,000円(税込4,320円)。1味につき3本(計6L)から製造します。",
  },
];

export default function CafeBakeryOemPage() {
  return (
    <OemPillar
      info={info}
      sections={sections}
      faq={faq}
      secondary={{ href: "/#contact-form", label: "無料サンプルを申し込む" }}
      ctaText="合わせたい焼き菓子やドリンク、持ち帰り販売の予定、使いたい素材があればお知らせください。"
    >
      <section id="menu" className={pillarCard}>
        <h2 className={pillarHeading}>ワッフルや焼き菓子に合う、軽やかな後味</h2>
        <p className="mt-3 leading-relaxed">
          乳脂肪ゼロで、食べたあとの口が重くなりません。国産米粉を使った独自製法による、氷っぽさのないなめらかな口どけ。味によって甘酒や白みそなどの発酵素材を合わせ、コクを出しています。
        </p>
        <p className="mt-3 leading-relaxed">
          ワッフルやドーナツの付け合わせ、パフェ、アフォガートに。生地やコーヒーの香りを生かしたいメニューによく合います。
        </p>
        <p className="mt-3 leading-relaxed">
          定番の味は業務用2L容器で1本税別4,000円(税込4,320円)、最小ロットは2本(計4L)です。1本で30〜40人前、1人前の商品代は約108〜144円(税込)。定期発注の条件はありません。請求書払いは、納品月の月末締め・翌月末払いです。
        </p>
      </section>

      <section id="retail" className={pillarCard}>
        <h2 className={pillarHeading}>店名入りの持ち帰りカップ</h2>
        <p className="mt-3 leading-relaxed">
          定番11種類から味を選び、100mlカップのフタに貴店オリジナルのシールを貼ります。開発費は0円。1個税別286円(税込目安309円)で、1味60個から製造します(120個推奨)。
        </p>
        <p className="mt-3 leading-relaxed">
          全11種が乳・卵・小麦・白砂糖不使用。ヴィーガンの方や、乳・卵・小麦を控えている方にもご案内しやすい持ち帰り商品です。
        </p>
      </section>

      <section id="development" className={pillarCard}>
        <h2 className={pillarHeading}>コーヒー・紅茶・果実で作るオリジナルの味</h2>
        <p className="mt-3 leading-relaxed">
          自家焙煎のコーヒー、お店で出している茶葉、季節の果実。看板の素材をアイスにします。開発費は税別30,000円で、試作2回までの原材料費を含みます。試作品の送料と梱包費は別途かかります。
        </p>
        <p className="mt-3 leading-relaxed">
          製造は、2L容器が1本税別4,000円(税込4,320円)で1味3本(計6L)から、100mlカップが1個税別286円で1味60個から。店内用と持ち帰り用の両方をお選びいただくこともできます。
        </p>
      </section>
    </OemPillar>
  );
}
