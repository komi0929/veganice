import { ChevronDown } from "lucide-react";

interface FaqItem {
  id: string;
  q: string;
  answer: string;
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "flavor-mix",
    q: "カップアイスは複数の味を組み合わせられますか？",
    answer:
      "プラン①・②のオリジナルカップは「1味60個単位」での製造となりますが、複数フレーバーの同梱出荷（例：2味×各60個＝計120個で1箱）や業務用バルクとの混載は自由です。まずは当社ロゴの定番カップ（税別300円／個）で試されたい場合は、5個単位・合計60個から複数味を組み合わせられます。",
  },
  {
    id: "seal-spec",
    q: "天面シールのデザインや印刷もお願いできますか？台紙データはどうなりますか？",
    answer:
      "天面丸シール（正円・直径72mm）のデザイン制作および印刷手配は弊社では行っておらず、お客様側でご用意（ご支給）いただく形となります。そのぶん、通常の定番100mlカップ（税別300円／税込324円）からシール代分（1個あたり税込15円）をお値引きした税別286円（税込目安309円）でご提供しています。側面の法定一括表示ラベルは当社で作成・貼付します。なお、お見積り・ご検討段階でデザインをご準備いただく必要はなく、正式にご発注いただいた後にお送りする専用お手続きフォームから丸シールの台紙データ（Adobe Illustrator .ai）と制作ガイド（PDF）をダウンロードいただけます。",
  },
  {
    id: "plan2-ingredient-and-cost",
    q: "プラン②（食材ご提供でのレシピ開発）で必要な食材量と試作の進め方は？",
    answer:
      "ご指定の食材を無償でご支給いただきます（果物ピューレ・果汁なら試作で約400〜800g・量産最小60個／6Lで約1.8〜3.2kg目安、茶葉粉末なら試作40〜90g・量産180〜360g目安）。専用レシピ開発費 30,000円（税別）の中で試作サンプルを2回まで作成でき、1回目のご試食後のご意見をもとに2回目の調整試作まで開発費内で対応します（試作1回ごとに原材料費税別1,500円・梱包資材費税別200円・60サイズ冷凍便送料の実費がかかります）。※事前に卵・乳・小麦を含まないことを確認できた食材のみお預かりします。",
  },
  {
    id: "freezer-and-shelf-life",
    q: "小型の冷凍庫でも保管できますか？廃棄ロスは出ませんか？",
    answer:
      "カップ60〜120個（または2Lバルク3本＝6L）は、ヤマト冷凍便100サイズの段ボール1箱に収まる量です。冷凍で長期間品質が安定して保たれるため、期限切れによる廃棄ロスが出にくい仕様です。",
  },
  {
    id: "allergen-and-soy-free",
    q: "豆乳・ナッツを使わない味や、アレルギー対応はどうなっていますか？",
    answer:
      "福岡の「卵・乳・小麦を持ち込まない専用工房」で製造しており、全品とも乳・卵・小麦・白砂糖不使用です。定番11種のうち果実系5種（マンゴー・ミックスベリー・りんご・もも・ドラゴンフルーツ）は豆乳・ナッツも不使用です（ショコラのみアーモンド使用）。",
  },
  {
    id: "lead-time-and-payment",
    q: "注文から納品までの期間と、お支払い方法は？",
    answer:
      "ご相談から初回量産のお届けまでは最短約1か月（2回目以降の追加注文は専用Webページから手配でき、通常5営業日前後で発送）です。お支払いは試作開発費・量産代金ともに「納品月の月末締め・翌月末請求書払い（銀行振込）」です。",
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
