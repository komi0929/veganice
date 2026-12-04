"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  OEM_COURSES,
  PRICING_CONSTANTS,
  SHIPPING_REGIONS,
  simulateCustomerEconomics,
  type OemCourseId,
  type OemFormatId,
  type ShippingRegionKey,
} from "../data/oemSpecs";
import { dispatchOemIntent, subscribeOemIntent } from "../lib/oemInteraction";

export default function OemSimulatorSection() {
  const [courseId, setCourseId] = useState<OemCourseId>("seal_only");
  const [formatId, setFormatId] = useState<OemFormatId>("cup");
  const [sellingPrice, setSellingPrice] = useState<number>(600);
  const [regionKey, setRegionKey] = useState<ShippingRegionKey>("kanto_shinetsu");
  const [bundleTrial, setBundleTrial] = useState<boolean>(false);

  const handleCourseChange = (nextCourse: OemCourseId) => {
    setCourseId(nextCourse);
    if (nextCourse === "seal_only" && formatId === "bulk") {
      setFormatId("cup");
    }
  };

  useEffect(() => {
    return subscribeOemIntent((detail) => {
      if (detail.target === "simulator" && detail.courseId && detail.courseId !== "undecided") {
        handleCourseChange(detail.courseId);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formatId]);

  const handleFormatChange = (nextFormat: OemFormatId) => {
    setFormatId(nextFormat);
    if (nextFormat === "cup" && sellingPrice < 480) {
      setSellingPrice(600);
    } else if (nextFormat === "bulk" && sellingPrice > 700) {
      setSellingPrice(550);
    }
  };

  const result = simulateCustomerEconomics({
    courseId,
    formatId,
    sellingPriceTaxIncl: sellingPrice,
    regionKey,
    bundleTrialWithRegularOrder: bundleTrial,
  });

  const selectedCourse = OEM_COURSES.find((c) => c.id === courseId) ?? OEM_COURSES[0];
  const minSlider = formatId === "cup" ? 480 : 400;
  const maxSlider = formatId === "cup" ? 800 : 750;
  const profitPctClamped = Math.min(80, Math.max(10, result.storeGrossMarginPercent));
  const costPctClamped = 100 - profitPctClamped;

  return (
    <section id="simulator" className="scroll-mt-16 bg-[#f7f3ec] py-12 sm:py-18">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-brand mb-1.5 text-xs font-bold tracking-wide">
            初期総額・手残り利益・送料・保管サイズ
          </p>
          <h2 className="text-ink text-2xl leading-snug font-bold tracking-tight sm:text-3xl">
            送料込みの初期費用と、お店の手残り粗利をその場で試算
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 左側：タップで選ぶ条件パネル */}
          <div className="space-y-6 rounded-3xl bg-white p-6 shadow-2xs sm:p-8 lg:col-span-7">
            <div>
              <label className="text-ink block text-sm font-bold">1. プランを選ぶ</label>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {OEM_COURSES.map((course) => {
                  const active = course.id === courseId;
                  return (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => handleCourseChange(course.id)}
                      className={`min-h-14 cursor-pointer rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? "border-brand bg-brand/8 text-ink ring-brand/20 ring-2"
                          : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      <p className="text-xs font-bold">{course.shortTitle}</p>
                      <p className="text-brand mt-1 text-xs font-bold">
                        {course.devFeeExTax > 0
                          ? `初期開発費 税別 ¥${course.devFeeExTax.toLocaleString("ja-JP")}`
                          : "初期開発費 ¥0"}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="text-ink block text-sm font-bold">2. 納品形態を選ぶ</label>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleFormatChange("cup")}
                  className={`min-h-14 cursor-pointer rounded-2xl border p-3.5 text-left transition-all ${
                    formatId === "cup"
                      ? "border-brand bg-brand/8 text-ink ring-brand/20 ring-2"
                      : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <p className="text-sm font-bold">100ml 個食カップ</p>
                  <p className="text-ink-muted mt-0.5 text-xs">
                    店頭販売・ギフトに（税別¥{PRICING_CONSTANTS.cupOemPriceExTax}／税込目安¥
                    {PRICING_CONSTANTS.cupOemPriceTaxIncl}）
                  </p>
                </button>
                <button
                  type="button"
                  disabled={courseId === "seal_only"}
                  onClick={() => handleFormatChange("bulk")}
                  className={`min-h-14 rounded-2xl border p-3.5 text-left transition-all ${
                    courseId === "seal_only"
                      ? "cursor-not-allowed border-gray-100 bg-gray-50 text-gray-400"
                      : formatId === "bulk"
                        ? "border-brand bg-brand/8 text-ink ring-brand/20 cursor-pointer ring-2"
                        : "cursor-pointer border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <p className="text-sm font-bold">2L 業務用バルク</p>
                  <p className="mt-0.5 text-xs">
                    {courseId === "seal_only"
                      ? "※既存味のバルクは定番卸(4L〜)で対応"
                      : "店内デザート皿盛りに（2L 税別¥4,000）"}
                  </p>
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-[#faf8f4] p-4 sm:p-5">
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="oem-selling-price" className="text-ink text-sm font-bold">
                  3. お店での想定販売価格（税込）
                </label>
                <span className="text-brand shrink-0 text-2xl font-bold whitespace-nowrap">
                  ¥{sellingPrice.toLocaleString("ja-JP")}
                  <span className="text-ink-muted ml-1 text-xs font-normal">
                    ／1{result.servingUnitLabel}
                  </span>
                </span>
              </div>
              <input
                id="oem-selling-price"
                type="range"
                min={minSlider}
                max={maxSlider}
                step={10}
                value={sellingPrice}
                onChange={(e) => setSellingPrice(Number(e.target.value))}
                className="slider-brand mt-4 h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-gray-200"
              />
              <div className="text-ink-muted mt-1.5 flex justify-between text-xs">
                <span>¥{minSlider}</span>
                <span>標準目安：¥600前後</span>
                <span>¥{maxSlider}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="oem-region" className="text-ink block text-sm font-bold">
                  4. お届け先エリア
                </label>
                <select
                  id="oem-region"
                  value={regionKey}
                  onChange={(e) => setRegionKey(e.target.value as ShippingRegionKey)}
                  className="text-ink mt-2 min-h-11 w-full rounded-xl border border-gray-200 bg-white px-3.5 text-sm font-medium"
                >
                  {SHIPPING_REGIONS.map((r) => (
                    <option key={r.key} value={r.key}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>

              {selectedCourse.devFeeExTax > 0 && (
                <div className="flex items-end">
                  <label className="flex min-h-11 w-full cursor-pointer items-center gap-2.5 rounded-xl border border-gray-200 bg-[#fafaf8] px-3 py-2 text-xs leading-snug">
                    <input
                      type="checkbox"
                      checked={bundleTrial}
                      onChange={(e) => setBundleTrial(e.target.checked)}
                      className="h-4 w-4 shrink-0 rounded accent-[#3e6044]"
                    />
                    <span className="text-ink-light">定番卸と試作を同梱する（試作送料 ¥0）</span>
                  </label>
                </div>
              )}
            </div>
          </div>

          {/* 右側：結果パネル＋1タップ相談ブリッジ */}
          <div className="flex flex-col justify-between rounded-3xl bg-white p-6 shadow-2xs sm:p-8 lg:col-span-5">
            <div className="space-y-5">
              <div>
                <p className="text-brand text-xs font-bold">リアルタイム試算結果</p>
                <h3 className="text-ink mt-0.5 text-lg font-bold">
                  1{result.servingUnitLabel}あたりの内訳と初期総額目安
                </h3>
              </div>

              <div>
                <div className="flex h-11 w-full overflow-hidden rounded-2xl bg-gray-100 text-xs font-bold">
                  <motion.div
                    animate={{ width: `${costPctClamped}%` }}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                    className="flex items-center justify-center bg-gray-300/80 px-2 whitespace-nowrap text-gray-700"
                  >
                    仕入+送料 {100 - result.storeGrossMarginPercent}%
                  </motion.div>
                  <motion.div
                    animate={{ width: `${profitPctClamped}%` }}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                    className="bg-brand flex items-center justify-center px-2 whitespace-nowrap text-white"
                  >
                    お店利益 {result.storeGrossMarginPercent}%
                  </motion.div>
                </div>
                <div className="text-ink-light mt-2 flex justify-between text-xs">
                  <span>送料込仕入（税抜）：約¥{result.unitCostExTaxRecommended}</span>
                  <span className="text-brand font-bold">
                    1{result.servingUnitLabel}の利益（税抜）：約¥{result.unitGrossProfitExTax}
                  </span>
                </div>
              </div>

              <div className="border-brand/25 bg-brand/5 rounded-2xl border p-4 text-center">
                <p className="text-brand text-xs font-bold">
                  リピート1回・{result.recommendedLotLabel}のお店利益目安（税抜）
                </p>
                <p className="text-brand mt-1.5 text-3xl font-bold">
                  約 ¥{result.recommendedLotProfitExTax.toLocaleString("ja-JP")}
                </p>
              </div>

              <div className="space-y-2.5 rounded-2xl bg-[#faf8f4] p-4 text-xs">
                <div className="flex items-baseline justify-between">
                  <span className="text-ink-light">初回ご試作のご負担（税込・送料込）</span>
                  <span className="text-ink text-base font-bold">
                    ¥{result.initialTrialTotalTaxIncl.toLocaleString("ja-JP")}
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-ink-light">
                    初回最小ロット（{formatId === "cup" ? "60個" : "6L"}・税込・送料込）
                  </span>
                  <span className="text-ink text-base font-bold">
                    ¥{result.firstLotTotalTaxIncl.toLocaleString("ja-JP")}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-t border-gray-200/80 pt-2.5">
                  <span className="text-ink font-bold">初回納品までのご負担総額（税込）</span>
                  <span className="text-brand text-lg font-bold">
                    ¥{result.initialGrandTotalTaxIncl.toLocaleString("ja-JP")}
                  </span>
                </div>
                {selectedCourse.devFeeExTax > 0 && (
                  <div className="flex items-baseline justify-between pt-1">
                    <span className="text-ink-light">試作ご負担が売上になじむ目安</span>
                    <span className="text-brand font-bold">
                      約 {result.familiarizeUnits} {result.servingUnitLabel}（1日3
                      {result.servingUnitLabel}で約{result.familiarizeWeeksAt3PerDay}週間）
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5">
              <button
                type="button"
                onClick={() =>
                  dispatchOemIntent({
                    target: "contact",
                    tab: "oem",
                    courseId,
                    formatId,
                  })
                }
                className="bg-cta hover:bg-cta-hover min-h-12 w-full cursor-pointer rounded-full px-5 py-3 text-sm font-bold text-white shadow-2xs transition-colors"
              >
                この条件（{selectedCourse.shortTitle}・{formatId === "cup" ? "カップ" : "2Lバルク"}
                ）で無料相談する →
              </button>
              <p className="text-ink-muted mt-2.5 text-[11px] leading-relaxed">
                ※利益・仕入単価は税抜、初期総額は税込目安です。天面シール印刷代およびプラン②の主役素材ご支給分は別途となります。
              </p>
            </div>
          </div>
        </div>

        {/* 疑問の多い「地域別クール便送料表」と「冷凍庫保管スペース目安」をその場で併設 */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-3xl bg-white p-5 shadow-2xs sm:p-6 lg:col-span-7">
            <h3 className="text-ink text-sm font-bold sm:text-base">
              福岡発 ヤマトクール冷凍便 税込送料一覧（契約運賃）
            </h3>
            <p className="text-ink-muted mt-1 text-xs">
              60サイズ：試作6個 ／ 100サイズ：100mlカップ60〜120個 または 2Lバルク3本（6L） ／
              120サイズ：2Lバルク6本（12L）
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs whitespace-nowrap">
                <thead className="bg-[#f7f3ec]">
                  <tr>
                    <th scope="col" className="p-2.5 font-bold">
                      地域
                    </th>
                    <th scope="col" className="p-2.5 text-right font-bold">
                      60サイズ
                    </th>
                    <th scope="col" className="p-2.5 text-right font-bold">
                      100サイズ
                    </th>
                    <th scope="col" className="p-2.5 text-right font-bold">
                      120サイズ
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {SHIPPING_REGIONS.map((r) => (
                    <tr key={r.key}>
                      <th scope="row" className="p-2.5 font-medium text-gray-800">
                        {r.label}
                      </th>
                      <td className="p-2.5 text-right tabular-nums">
                        ¥{r.coolFareTaxIncl.size60.toLocaleString("ja-JP")}
                      </td>
                      <td className="text-brand p-2.5 text-right font-bold tabular-nums">
                        ¥{r.coolFareTaxIncl.size100.toLocaleString("ja-JP")}
                      </td>
                      <td className="p-2.5 text-right tabular-nums">
                        ¥{r.coolFareTaxIncl.size120.toLocaleString("ja-JP")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl bg-white p-5 shadow-2xs sm:p-6 lg:col-span-5">
            <div>
              <h3 className="text-ink text-sm font-bold sm:text-base">
                小さなお店の冷凍庫でも収まるサイズ設計
              </h3>
              <ul className="text-ink-light mt-3 space-y-2.5 text-xs leading-relaxed">
                <li>
                  <strong className="text-ink">・100ml個食カップ（60〜120個）：</strong>
                  冷凍便100サイズ1箱に最大120個まで同梱できます。60個なら小型冷凍ストッカーの1段分に無理なく収まる量です。
                </li>
                <li>
                  <strong className="text-ink">・業務用2Lバルク（最小4L〜／OEM 6L〜）：</strong>
                  定番卸は最小4L（1L×4本 または 2L×2本）から、OEMは2L×3本（6L）単位でお届けします。
                </li>
                <li>
                  <strong className="text-ink">・賞味期限表示義務なし（種類別：氷菓）：</strong>
                  −18℃以下保存の氷菓のため、食品表示基準上の賞味期限表示義務はなく、期限切れによる廃棄が出にくい設計です。
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
