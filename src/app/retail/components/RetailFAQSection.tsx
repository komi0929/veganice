const faqs = [
  {
    q: "オリジナルシールに指定のサイズはありますか？",
    a: "直径72mmの丸型で、冷凍用の糊を使ったシールをご用意ください。原材料などの法定表示は弊社のラベルに記載しますので、シールに入れていただく必要はありません。",
  },
  {
    q: "シールのデザインや印刷もお願いできますか？",
    a: "申し訳ございませんが、デザインと印刷は承っておりません。その分、オリジナルシールの場合は1個あたり税込15円お安くしております。",
  },
  {
    q: "オリジナルシールで、複数の味を注文できますか？",
    a: "はい、可能です。1味60個からの製造となりますので、2種類の場合は合計120個からとなります。",
  },
  {
    q: "ナッツアレルギーの方にも販売できますか？",
    a: "ショコラにはアーモンドを使用しています。ほかの味も同じ工房で製造しておりますので、ナッツアレルギーのお客様には必ずその旨をお伝えください。",
  },
  {
    q: "60個でどのくらいの大きさになりますか？",
    a: "100サイズの箱1つに収まります。ヤマト運輸のクール冷凍便でお届けします。",
  },
  {
    q: "毎月の注文は必要ですか？",
    a: "いいえ。定期購入の縛りはありませんので、必要なときにご注文ください。",
  },
  {
    q: "支払い方法を教えてください。",
    a: "月末締めでご請求書をお送りします。翌月末までに銀行振込でお支払いください。",
  },
] as const;

export default function RetailFAQSection() {
  return (
    <section id="faq" className="bg-bg-white scroll-mt-14 py-12 sm:py-18">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold sm:text-3xl">
          よくある質問
        </h2>
        <div className="mt-6 divide-y divide-stone-200 border-y border-stone-200">
          {faqs.map((faq) => (
            <details key={faq.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <span className="text-ink font-sans text-sm leading-relaxed font-bold sm:text-base">
                  {faq.q}
                </span>
                <span
                  className="text-brand shrink-0 font-sans text-xl leading-none transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                >
                  ＋
                </span>
              </summary>
              <p className="text-ink-light pb-5 font-sans text-sm leading-[1.85]">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
