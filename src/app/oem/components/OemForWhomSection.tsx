const PERSONAS = [
  {
    who: "ホテル・旅館・ゲストハウス",
    voice: "食の制限があるお客様にも出せるデザート",
    solve:
      "卵・乳・小麦を使わないヴィーガンアイスです。コースのデザートには業務用2L、客室や売店には貴店デザインのシールを貼ったカップを。",
  },
  {
    who: "農園・生産者・地域のお店",
    voice: "育てた果物やお茶を使った、オリジナルのアイス",
    solve:
      "お送りいただいた果物や茶葉、焙煎したコーヒーに合わせて、専用のレシピを開発します。製造は当社の工房で。設備をそろえなくても、カップ60個または業務用2L×3本から商品にできます。",
  },
  {
    who: "カフェ・ベーカリー・飲食店",
    voice: "店頭や通販で売れる、お店オリジナルのカップアイス",
    solve:
      "定番の11種類から味を選び、フタのシールを貴店のデザインに。このプランなら開発費は0円です。お持ち帰りやギフトにもお使いください。",
  },
  {
    who: "ネット販売・イベント・開業準備中の方",
    voice: "実店舗がなくても始められるアイスの販売",
    solve:
      "カップなら1つの味につき60個から。初めての商品づくりでも、在庫を抑えて始められます。法人・個人を問わず、企画の段階からご相談ください。",
  },
] as const;

export default function OemForWhomSection() {
  return (
    <section id="for-whom" className="scroll-mt-16 bg-[#f7f3ec] py-16 sm:py-22">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold tracking-[-0.02em] sm:text-3xl">
          こんなお店・企画に
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {PERSONAS.map((item) => (
            <div
              key={item.who}
              className="rounded-2xl border border-stone-200/90 bg-white p-6 sm:p-7"
            >
              <p className="text-brand text-xs font-bold">{item.who}</p>
              <h3 className="text-ink mt-2 font-serif text-base leading-relaxed font-bold sm:text-lg">
                {item.voice}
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
