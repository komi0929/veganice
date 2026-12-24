const rows = [
  ["卸価格（1個）", "税別300円（税込324円）", "税別286円（税込309円）"],
  ["税込600円で販売した場合の粗利", "1個 276円", "1個 291円"],
  ["最小ロット", "合計60個から（1味5個単位）", "1味60個から"],
  ["ご用意いただくもの", "なし", "フタに貼るシール"],
  ["原材料などの表示ラベル", "弊社で貼付", "弊社で貼付"],
  ["納期", "通常5営業日前後", "初回は最短約1か月、2回目以降は通常5営業日前後"],
] as const;

export default function RetailPriceSection() {
  return (
    <section id="price" className="bg-bg-white scroll-mt-14 py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        <h2 className="text-ink font-serif text-[23px] leading-snug font-bold sm:text-3xl">
          価格・最小ロット
        </h2>
        <table className="mt-6 w-full table-fixed border-collapse text-left font-sans text-[13px] leading-relaxed sm:text-[15px]">
          <thead>
            <tr className="border-ink/60 border-b align-bottom">
              <th className="w-[28%] py-3">
                <span className="sr-only">項目</span>
              </th>
              <th className="text-brand px-2 py-3 font-bold sm:px-4">完成品をそのまま</th>
              <th className="text-brand px-2 py-3 font-bold sm:px-4">オリジナルシール</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, standard, original]) => (
              <tr key={label} className="border-b border-stone-300 align-top">
                <th className="text-ink-light py-3.5 pr-1 font-normal">{label}</th>
                <td className="text-ink px-2 py-3.5 sm:px-4">
                  {standard.split("（").map((part, i) => (
                    <span key={part} className="inline-block">
                      {i ? `（${part}` : part}
                    </span>
                  ))}
                </td>
                <td className="text-ink px-2 py-3.5 sm:px-4">
                  {original.split("（").map((part, i) => (
                    <span key={part} className="inline-block">
                      {i ? `（${part}` : part}
                    </span>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-ink-light mt-4 font-sans text-[13px] leading-[1.85] sm:text-sm">
          内容量はいずれも100ml。販売価格は自由に設定いただけます。送料は別途ご負担いただき、上記の粗利には含まれていません。60個お届けの場合の送料（税込）は、九州・中国2,189円、四国・関西2,310円、中部・北陸2,442円、関東・信越2,706円、東北3,014円、北海道3,586円、沖縄3,234円です。
        </p>
      </div>
    </section>
  );
}
