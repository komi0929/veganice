import { SHIPPING_REGIONS } from "@/app/oem/data/oemSpecs";

interface ShippingRatesDetailsProps {
  defaultOpen?: boolean;
  className?: string;
}

export default function ShippingRatesDetails({
  defaultOpen = false,
  className = "mt-3",
}: ShippingRatesDetailsProps) {
  return (
    <details
      open={defaultOpen}
      className={`group rounded-2xl border border-stone-200/80 bg-[#fafaf8] px-4 py-3 ${className}`}
    >
      <summary className="text-ink flex cursor-pointer list-none items-center justify-between gap-2 font-sans text-xs font-bold sm:text-[13px] [&::-webkit-details-marker]:hidden">
        <span>地域別のクール冷凍便送料目安を見る（福岡発・税込）</span>
        <span
          className="text-brand shrink-0 transition-transform duration-200 group-open:rotate-180"
          aria-hidden="true"
        >
          ▾
        </span>
      </summary>

      <div className="mt-3 overflow-x-auto rounded-xl border border-stone-200/80 bg-white">
        <table className="w-full border-collapse text-left font-sans text-xs whitespace-nowrap">
          <thead className="border-b border-stone-200 bg-[#f7f3ec] text-[11px] font-bold text-stone-700">
            <tr>
              <th scope="col" className="px-3 py-2">
                お届け地域
              </th>
              <th scope="col" className="px-3 py-2 text-right">
                60サイズ（試食6個）
              </th>
              <th scope="col" className="px-3 py-2 text-right">
                100サイズ（4〜6L／60〜120個）
              </th>
              <th scope="col" className="px-3 py-2 text-right">
                120サイズ（8〜12L）
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200/70">
            {SHIPPING_REGIONS.map((r) => (
              <tr key={r.key}>
                <th scope="row" className="text-ink px-3 py-2 font-bold">
                  {r.label}
                </th>
                <td className="text-ink-light px-3 py-2 text-right tabular-nums">
                  ¥{r.coolFareTaxIncl.size60.toLocaleString()}
                </td>
                <td className="text-ink px-3 py-2 text-right font-bold tabular-nums">
                  ¥{r.coolFareTaxIncl.size100.toLocaleString()}
                </td>
                <td className="text-ink-light px-3 py-2 text-right tabular-nums">
                  ¥{r.coolFareTaxIncl.size120.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
