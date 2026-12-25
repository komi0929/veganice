import Link from "next/link";
import OemPillar, { pillarCard, pillarHeading, pillarMetadata } from "../components/OemPillar";

const info = {
  path: "/oem/hotel-ryokan",
  label: "ホテル・旅館向けアイスOEM",
  title: "ホテル・旅館向けヴィーガンアイスOEM（2Lバルク6L〜・客室カップ60個〜） | SoyStories",
  description:
    "福岡市のスイーツ店「SoyStories」が、市内の自社工房でつくるヴィーガンアイスです。乳脂肪ゼロで食後も軽やかな後味、国産米粉を使ったなめらかな口どけ。乳・卵・小麦は使いません。会席やラウンジには業務用2Lバルク（1本 税別4,000円、定番の味は4L・オリジナルの味は6Lから）、客室や売店には100mlカップ（1個 税別286円、1味60個から）。全国へ冷凍便でお届けします。",
};

export const metadata = pillarMetadata(info);

const sections = [
  ["service", "ホテル・旅館での3つの使い方"],
  ["inbound", "海外からのお客様への原材料案内"],
] as const;

const faq = [
  {
    question: "会席用の2Lバルクは何本から仕入れられますか？",
    answer:
      "定番の味は最小4L（2L×2本）からです。定期発注の条件はありません。請求書払いは納品月の月末締め・翌月末払いです。",
  },
  {
    question: "部屋出し用のカップは客室冷蔵庫で保管できますか？",
    answer:
      "冷凍品のため、冷蔵室では保管できません。客室に置く場合は冷凍室をお使いください。館内の冷凍庫で保管し、お出しするときにお部屋へ運ぶ方法もあります。",
  },
  {
    question: "お宿オリジナルのカップはいくつから作れますか？",
    answer:
      "1つの味につき60個からです。定番11種類から味を選び、フタにお宿オリジナルのシールを貼ります。開発費は0円、カップは1個 税別286円（税込 約309円）。シールは、印刷したものをお宿でご用意ください。",
  },
  {
    question: "海外からのお客様に原材料を案内できますか？",
    answer:
      "はい。全11種の原材料を英語でまとめたページ（soystories.cafe/flavors）を、客室やフロントでそのままお使いください。豆乳・ナッツを原材料に使わない果実系も5種あります。なお、定番11種は香り付けのバニラ香料にアルコールを含みます。気になる原材料は、味ごとにお問い合わせください。",
  },
  {
    question: "料理との相性を確認するため試食できますか？",
    answer: "無料サンプルをご用意しています。原則としてお申し込みの翌日に発送します。",
  },
];

export default function HotelRyokanOemPage() {
  return (
    <OemPillar
      info={info}
      sections={sections}
      faq={faq}
      secondary={{ href: "/#contact-form", label: "無料サンプルを申し込む" }}
      ctaText="会席、客室、売店などの用途と、ご希望の数量・納品日をお知らせください。海外からのお客様に案内したい原材料についても、ご相談を承ります。"
    >
      <section id="service" className={pillarCard}>
        <h2 className={pillarHeading}>ホテル・旅館での3つの使い方</h2>
        <div className="mt-5">
          <h3 className="text-brand font-bold">会席・コース料理のデザート</h3>
          <p className="mt-2 leading-relaxed">
            乳脂肪ゼロで、後味は軽やか。お食事のあとにも出しやすいアイスです。業務用の定番2Lバルクは1本税別4,000円（税込4,320円）。30〜40人前に分けると、商品代は1人前約108〜144円（税込）が目安です。
          </p>
        </div>
        <div className="mt-5">
          <h3 className="text-brand font-bold">部屋出し・客室用の100mlカップ</h3>
          <p className="mt-2 leading-relaxed">
            1人分ずつのカップ入り。カットフルーツに代わるデザートとして、館内の冷凍庫に用意しておけます。お出しするときにお部屋へ運ぶか、客室に冷凍室があればそちらで保管してください。
          </p>
        </div>
        <div className="mt-5">
          <h3 className="text-brand font-bold">売店・お土産用のオリジナルカップ</h3>
          <p className="mt-2 leading-relaxed">
            定番11種類から味を選び、フタにお宿オリジナルのシールを貼ります。開発費は0円。100mlカップは1個
            税別286円（税込 約309円）、1味60個から（おすすめは120個）です。
          </p>
        </div>
      </section>

      <section id="inbound" className={pillarCard}>
        <h2 className={pillarHeading}>海外からのお客様への原材料案内</h2>
        <p className="mt-3 leading-relaxed">
          アイスは、乳・卵・小麦を持ち込まない専用工房でつくっています（ナッツ類は使用します）。豆乳・ナッツを原材料に使わない果実系も5種。定番11種は、香り付けのバニラ香料にアルコールを含みます。
        </p>
        <p className="mt-3 leading-relaxed">
          全11種の原材料とアレルゲンは、{" "}
          <Link
            href="/flavors"
            target="_blank"
            className="text-brand font-bold underline underline-offset-4"
          >
            英語フレーバー案内ページ（/flavors）
          </Link>{" "}
          にまとめました。客室やダイニングでのご案内に、そのままお使いください。
        </p>
        <p className="mt-3 leading-relaxed">
          福岡市のスイーツ店「SoyStories」は、ヴィーガン対応のお店を探せる世界的な口コミサイト「HappyCow」で★5.0、Googleマップで★4.7（270件以上）。Googleマップの評価は、アイス以外のメニューも含めたお店全体へのものです。
        </p>
      </section>
    </OemPillar>
  );
}
