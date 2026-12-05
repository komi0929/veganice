import type { ReactNode } from "react";
import { ChevronDown, Download } from "lucide-react";
import { LID_STICKER_SPEC } from "../data/oemSpecs";

interface FaqItem {
  id: string;
  q: string;
  answer: string;
  extra?: ReactNode;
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
    q: "ご支給する天面シールのサイズやテンプレートはありますか？",
    answer:
      "正円・直径72mm（塗り足し込み78mm）の丸シールを、ご発注数＋予備5〜10%ご支給いただきます（結露や剥がれを防ぐため、耐水フィルム＋ラミネート加工＋冷凍用強粘着糊を推奨しています。側面の法定一括表示ラベルは当社で作成・貼付します）。入稿用テンプレートは下記からダウンロードいただけます。",
    extra: (
      <div className="mt-2.5 flex flex-wrap gap-2">
        <a
          href={LID_STICKER_SPEC.guidePdfHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand border-brand/30 hover:bg-brand/8 inline-flex items-center gap-1.5 rounded-full border bg-[#fafaf8] px-3.5 py-1.5 text-xs font-bold transition-colors"
        >
          <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {LID_STICKER_SPEC.guidePdfLabel}
        </a>
        <a
          href={LID_STICKER_SPEC.aiTemplateHref}
          download
          className="text-brand border-brand/30 hover:bg-brand/8 inline-flex items-center gap-1.5 rounded-full border bg-[#fafaf8] px-3.5 py-1.5 text-xs font-bold transition-colors"
        >
          <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {LID_STICKER_SPEC.aiTemplateLabel}
        </a>
      </div>
    ),
  },
  {
    id: "plan2-ingredient-and-cost",
    q: "プラン②（食材ご提供でのレシピ開発）で必要な食材量と費用は？",
    answer:
      "ご指定の食材を無償でご支給いただきます（果物ピューレ・果汁なら試作で約400〜800g・量産最小60個／6Lで約1.8〜3.2kg目安、茶葉粉末なら試作40〜90g・量産180〜360g目安）。費用は専用レシピ開発費 30,000円（税別）のほか、試作1回につき原材料費 1,500円（税別）・梱包資材費 200円（税別）・60サイズ冷凍便送料の実費をご負担いただきます（2回目まで追加開発費0円）。※事前に卵・乳・小麦を含まないことを確認できた食材のみお預かりします。",
  },
  {
    id: "freezer-and-shelf-life",
    q: "小型の冷凍庫でも保管できますか？賞味期限はありますか？",
    answer:
      "カップ60〜120個（または2Lバルク3本＝6L）は、ヤマト冷凍便100サイズの段ボール1箱に収まる量です。種類別「氷菓（−18℃以下保存）」のため食品表示基準上の賞味期限表示義務はなく、期限切れによる廃棄ロスが出にくい仕様です。",
  },
  {
    id: "allergen-and-soy-free",
    q: "豆乳・ナッツを使わない味や、アレルギー対応はどうなっていますか？",
    answer:
      "福岡の「卵・乳・小麦を持ち込まない専用工房」で製造しており、全品とも乳・卵・小麦・白砂糖不使用です。定番11種のうち果実系5種（マンゴー・ミックスベリー・りんご・もも・ドラゴンフルーツ）は大豆・ナッツも不使用です（ショコラのみアーモンド使用）。",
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
                {item.extra}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
