const PERSONAS = [
  {
    who: "ホテル・旅館・ゲストハウス様",
    voice: "海外やアレルギーのお客様にも、みんなと同じ特別なアイスを出したい",
    solve:
      "夕食の最後を果物だけにせず、全員に同じデザートをお出しできます。客室や売店用のオリジナルカップも、天面シールのご支給で60個から作れます。",
  },
  {
    who: "農園・生産者・地域のお店様",
    voice: "大切に育てた果物やお茶を使って、オリジナルのアイスを商品化したい",
    solve:
      "ご提供いただいた果物や茶葉・焙煎コーヒーから専用レシピを開発。製造設備の投資なしで、カップ60個・業務用6Lから商品化できます。",
  },
  {
    who: "カフェ・ベーカリー・飲食店様",
    voice: "お店オリジナルのカップアイスを、店頭や通販で手軽に販売したい",
    solve:
      "既存の定番11フレーバーから味を選び、フタ用の天面シールをご支給いただくだけならレシピ開発費は0円。お持ち帰りやギフト販売をすぐ始められます。",
  },
  {
    who: "新ブランド・EC・イベント企画ご担当者様",
    voice: "実店舗はないけれど、こだわりのヴィーガンアイスで自社ブランドを始めたい",
    solve:
      "数千個の在庫を抱える必要はありません。ECやマルシェ・イベント販売など、実店舗をお持ちでない法人・個人の方の企画も承っています。",
  },
] as const;

export default function OemForWhomSection() {
  return (
    <section id="for-whom" className="scroll-mt-16 bg-[#f7f3ec] py-16 sm:py-22">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold tracking-[-0.02em] sm:text-3xl">
          こんな方におすすめです
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {PERSONAS.map((item) => (
            <div
              key={item.who}
              className="rounded-2xl border border-stone-200/90 bg-white p-6 sm:p-7"
            >
              <p className="text-brand text-xs font-bold">{item.who}</p>
              <h3 className="text-ink mt-2 font-serif text-base leading-relaxed font-bold sm:text-lg">
                「{item.voice}」
              </h3>
              <p className="text-ink-light mt-2.5 text-xs leading-[1.75] sm:text-sm">
                {item.solve}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
