export default function OemForWhomSection() {
  const personas = [
    {
      who: "ホテル・旅館・ゲストハウスの方",
      voice: "海外やアレルギーのお客様にも、みんなと同じ特別なアイスを出したい",
      solve:
        "夕食の最後を果物だけにせず、同じデザートをお出しできます。客室や売店用の宿ロゴ入りカップも60個から作れます。",
    },
    {
      who: "農園・生産者・地域のお店の方",
      voice: "大切に育てた果物やお茶で、自分たちだけのアイスを作りたい",
      solve:
        "完熟フルーツや自慢の茶葉・焙煎コーヒーを、機械の設備投資なしでオリジナルアイスに。少量から商品化できます。",
    },
    {
      who: "カフェ・飲食店・ショップの方",
      voice: "お店のロゴが入ったカップアイスを、店頭や通販で手軽に販売したい",
      solve:
        "人気の定番11種から味を選び、フタに丸シールを貼るだけなら初期開発費は0円。テイクアウトやギフト販売をすぐ始められます。",
    },
    {
      who: "新ブランド・EC・イベント企画の方",
      voice: "実店舗はないけれど、こだわりのヴィーガンアイスでブランドを始めたい",
      solve:
        "数千個の在庫を抱える必要はありません。ECやマルシェでの販売など、実店舗をお持ちでない方の企画も歓迎しています。",
    },
  ] as const;

  return (
    <section id="for-whom" className="scroll-mt-16 bg-[#f7f3ec] py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-brand text-xs font-bold tracking-wider">こんな方におすすめです</p>
        <h2 className="text-ink mt-2 font-serif text-2xl leading-snug font-bold sm:text-3xl">
          こんな想いから、ご相談をいただいています。
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {personas.map((item) => (
            <div
              key={item.who}
              className="rounded-2xl border border-stone-200/80 bg-white p-6 sm:p-7"
            >
              <p className="text-brand text-xs font-bold">{item.who}</p>
              <h3 className="text-ink mt-2 font-serif text-base leading-relaxed font-bold sm:text-lg">
                「{item.voice}」
              </h3>
              <p className="text-ink-light mt-2.5 text-xs leading-relaxed sm:text-sm">
                {item.solve}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
