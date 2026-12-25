import type { ReactNode } from "react";
import Link from "next/link";

interface FAQItem {
  q: string;
  a: ReactNode;
}

const faqs: FAQItem[] = [
  {
    q: "冷凍庫が小さいのですが、置けますか？",
    a: "1L・2Lの角型容器なので、コールドテーブルや小型冷凍庫のすき間にも収めやすい形です。ご注文は合計4L（1L×4本など）から。味の組み合わせは自由です。",
  },
  {
    q: "ベースの原料や、アルコール・五葷（ねぎ、にんにくなど）について教えてください",
    a: "抹茶・ほうじ茶・バニラ2種・アールグレイは豆乳、ショコラはアーモンドミルク、フルーツ系5種は果実とココナッツがベースです。五葷は全11種とも使っていません。一方、香り付けのバニラ香料にはアルコールが含まれるため、ハラール対応やアルコール不使用の商品としてはご案内していません。全原材料は、商品一覧の各カードに載せています。気になる原料があれば、フォームの備考欄からお尋ねください。味ごとにお答えします。",
  },
  {
    q: "アレルゲンの管理はどうなっていますか？",
    a: "卵・乳・小麦を持ち込まない専用工房で作っています。工房に持ち込む特定原材料等はナッツ類のみ。味により大豆・アーモンド・もも・りんごを含むため、アレルギーのあるお客様にお出しする際は、味ごとの原材料をご確認ください。",
  },
  {
    q: "持ち帰り用のカップや、店オリジナルの商品も頼めますか？",
    a: (
      <>
        はい。SoyStoriesのシールを貼った100mlカップは、税別300円で60個から。貴店オリジナルの天面シールを貼るカップは、開発費0円、1つの味につき60個から承ります。貴店の素材を使った味づくりもご相談ください。詳しくは{" "}
        <Link href="/wholesale" className="text-brand font-bold underline hover:opacity-80">
          定番卸一覧ページ
        </Link>{" "}
        または{" "}
        <Link
          href="/oem/plan?src=dessert_faq"
          className="text-brand font-bold underline hover:opacity-80"
        >
          OEMプラン案内
        </Link>{" "}
        をご覧ください。
      </>
    ),
  },
  {
    q: "卸価格・納期・お支払い方法は？",
    a: (
      <>
        業務用の角型容器は1L ¥2,000／2L
        ¥4,000（税別）。通常5営業日前後で、クール冷凍便にて発送します。2回目からのご注文は{" "}
        <a
          href="https://order.soystories.cafe/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand underline hover:opacity-80"
        >
          専用発注ページ
        </a>{" "}
        から1分で済みます。お支払いは納品月の月末締め・翌月末の請求書払い（銀行振込）です。
      </>
    ),
  },
];

export default function DessertFAQSection() {
  return (
    <section id="faq" className="scroll-mt-16 bg-[#f7f3ec] py-12 sm:py-18">
      <div className="mx-auto max-w-3xl px-6">
        <p className="text-brand mb-2 inline-flex items-center gap-2 text-xs font-bold tracking-wide">
          <span className="bg-brand inline-block h-px w-5" aria-hidden="true" />
          よくある質問
        </p>
        <h2 className="text-ink text-2xl leading-snug font-bold tracking-tight sm:text-3xl">
          仕入れの前によくいただくご質問
        </h2>

        <div className="mt-6 space-y-2.5">
          {faqs.map((faq) => (
            <details key={faq.q} className="group rounded-2xl bg-white shadow-2xs">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <span className="text-ink flex gap-2 text-sm leading-snug font-bold sm:text-[15px]">
                  <span className="text-brand">Q.</span>
                  {faq.q}
                </span>
                <span
                  className="text-brand shrink-0 text-lg leading-none transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                >
                  ＋
                </span>
              </summary>
              <div className="text-ink-light px-5 pb-4 pl-11 text-xs leading-[1.8] sm:text-sm">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
