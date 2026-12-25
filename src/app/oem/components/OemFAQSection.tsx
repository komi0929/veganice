import { ChevronDown } from "lucide-react";

interface FaqItem {
  id: string;
  q: string;
  answer: string;
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "seal-spec",
    q: "天面シールは、どうやって用意すればいいですか？",
    answer:
      "デザインと印刷は、貴店でのご手配をお願いしています。サイズは直径72mmの円形。専用ソフトがなくても、画像があればネット印刷で注文できます。ご発注後に手配ガイドと台紙データをお送りするので、ご相談の時点で用意がなくても大丈夫です。",
  },
  {
    id: "flavor-mix",
    q: "カップの味を何種類か組み合わせられますか？",
    answer:
      "はい。1つの味につき60個からなので、2種類なら60個ずつ、合計120個からです。少しずついろいろな味をそろえたいときは、SoyStoriesのシールを貼ったカップ（税別300円）もあります。こちらは合計60個から、5個単位で味を選べます。",
  },
  {
    id: "plan2-ingredient-and-cost",
    q: "プラン②では、素材がどのくらい必要ですか？",
    answer:
      "カップ60個または業務用2L×3本の場合、果物のピューレや果汁なら約1.8〜3.2kg、お茶の粉末なら約180〜360gが目安です。試作に使う量は、打ち合わせのときにお伝えします。",
  },
  {
    id: "allergen-and-soy-free",
    q: "豆乳やナッツを使わない味はありますか？",
    answer:
      "マンゴー・ミックスベリー・りんご・もも・ドラゴンフルーツの5種類は、豆乳もナッツも使っていません。ナッツを使っているのはショコラ（アーモンド）です。なお、どの味も、豆乳やナッツを扱う同じ工房で作っています。",
  },
  {
    id: "no-store",
    q: "実店舗がなくても相談できますか？",
    answer: "はい。ネット販売やイベント販売をされる方、開業準備中の方もお気軽にご相談ください。",
  },
  {
    id: "lead-time-and-payment",
    q: "支払い方法と、2回目以降の納期を教えてください。",
    answer:
      "お支払いは請求書払い（銀行振込）で、納品月の月末締め・翌月末払いです。2回目以降は、ご注文から通常5営業日前後で発送します。",
  },
];

export default function OemFAQSection() {
  return (
    <section
      id="faq"
      className="scroll-mt-16 border-t border-stone-200/70 bg-[#fafaf8] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold tracking-[-0.02em] sm:text-3xl">
          よくあるご質問
        </h2>

        <div className="mt-6 divide-y divide-stone-200/70 overflow-hidden rounded-2xl border border-stone-200/90 bg-white">
          {FAQ_ITEMS.map((item) => (
            <details key={item.id} className="group px-5 py-4 sm:px-6">
              <summary className="text-ink flex cursor-pointer list-none items-center justify-between gap-4 text-sm leading-snug font-bold sm:text-[15px] [&::-webkit-details-marker]:hidden">
                <span className="flex gap-2">
                  <span className="text-brand shrink-0">Q.</span>
                  <span>{item.q}</span>
                </span>
                <ChevronDown
                  className="text-brand h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="text-ink-light mt-2.5 pl-6 text-xs leading-[1.8] sm:text-sm">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
