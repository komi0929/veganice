"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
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

function SimulatorQuerySync({
  onSync,
}: {
  onSync: (course: OemCourseId | null, format: OemFormatId | null) => void;
}) {
  const searchParams = useSearchParams();
  const rawCourse = searchParams.get("course") || searchParams.get("plan");
  const rawFormat = searchParams.get("format");

  useEffect(() => {
    const parsedCourse: OemCourseId | null =
      rawCourse === "seal_only" || rawCourse === "custom_recipe" ? rawCourse : null;
    const parsedFormat: OemFormatId | null =
      rawFormat === "cup" || rawFormat === "bulk" ? rawFormat : null;
    if (parsedCourse || parsedFormat) {
      onSync(parsedCourse, parsedFormat);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rawCourse, rawFormat]);

  return null;
}

export default function OemSimulatorSection() {
  const [courseId, setCourseId] = useState<OemCourseId>("seal_only");
  const [formatId, setFormatId] = useState<OemFormatId>("cup");
  const [sellingPrice, setSellingPrice] = useState<number>(600);
  const [regionKey, setRegionKey] = useState<ShippingRegionKey>("kanto_shinetsu");
  const [bundleTrial, setBundleTrial] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // 「#simulator」へのリンクから来た時は、開いた状態で見せる
  useEffect(() => {
    const openByHash = () => {
      if (window.location.hash === "#simulator") setIsOpen(true);
    };
    const openByClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (link?.getAttribute("href") === "#simulator") setIsOpen(true);
    };
    openByHash();
    window.addEventListener("hashchange", openByHash);
    document.addEventListener("click", openByClick);
    return () => {
      window.removeEventListener("hashchange", openByHash);
      document.removeEventListener("click", openByClick);
    };
  }, []);

  const clampPriceForFormat = (nextFormat: OemFormatId, currentPrice: number): number => {
    if (nextFormat === "cup") {
      if (currentPrice < 480 || currentPrice > 800) return 600;
      return currentPrice;
    }
    if (currentPrice < 400 || currentPrice > 750) return 550;
    return currentPrice;
  };

  const handleCourseChange = (nextCourse: OemCourseId, preferredFormat?: OemFormatId) => {
    setCourseId(nextCourse);
    if (nextCourse === "seal_only") {
      setFormatId("cup");
      setSellingPrice((prev) => clampPriceForFormat("cup", prev));
    } else if (preferredFormat) {
      setFormatId(preferredFormat);
      setSellingPrice((prev) => clampPriceForFormat(preferredFormat, prev));
    }
  };

  const handleFormatChange = (nextFormat: OemFormatId) => {
    setFormatId(nextFormat);
    setSellingPrice((prev) => clampPriceForFormat(nextFormat, prev));
  };

  useEffect(() => {
    return subscribeOemIntent((detail) => {
      if (detail.target === "simulator") {
        setIsOpen(true);
        const nextFmt =
          detail.formatId === "bulk" || detail.formatId === "cup" ? detail.formatId : undefined;
        if (detail.courseId && detail.courseId !== "undecided") {
          handleCourseChange(detail.courseId, nextFmt);
        } else if (nextFmt) {
          handleFormatChange(nextFmt);
        }
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
    <section id="simulator" className="scroll-mt-16 bg-[#f7f3ec] pb-14 sm:pb-20">
      <Suspense fallback={null}>
        <SimulatorQuerySync
          onSync={(qCourse, qFormat) => {
            if (qCourse) {
              handleCourseChange(qCourse, qFormat ?? undefined);
            } else if (qFormat) {
              handleFormatChange(qFormat);
            }
          }}
        />
      </Suspense>
      <div className="mx-auto max-w-6xl px-6">
        <h2>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="simulator-panel"
            onClick={() => setIsOpen((prev) => !prev)}
            className="text-ink flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border border-stone-200/90 bg-white px-5 py-4 text-left text-base font-bold sm:px-7 sm:text-lg"
          >
            費用と利益の目安を計算する
            <ChevronDown
              className={`text-brand h-5 w-5 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>
        </h2>

        <div id="simulator-panel" hidden={!isOpen}>
          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 左側：条件パネル（① → ② の正順） */}
            <div className="space-y-5 rounded-2xl border border-stone-200/90 bg-white p-5 sm:p-7 lg:col-span-7">
              <div>
                <label className="text-ink block text-sm font-bold">1. プランを選ぶ</label>
                <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
                        <p className="text-brand mt-1 text-xs font-bold tabular-nums">
                          {course.devFeeExTax > 0
                            ? `レシピ開発費 ${course.devFeeExTax.toLocaleString("ja-JP")}円（税別）`
                            : "レシピ開発費 0円"}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-ink block text-sm font-bold">2. 納品形態を選ぶ</label>
                <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleFormatChange("cup")}
                    className={`min-h-14 cursor-pointer rounded-2xl border p-3.5 text-left transition-all ${
                      formatId === "cup"
                        ? "border-brand bg-brand/8 text-ink ring-brand/20 ring-2"
                        : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    <p className="text-sm font-bold">100mlカップ（60個〜）</p>
                    <p className="text-ink-muted mt-0.5 text-xs">
                      客室・売店・物販・ECに（1個 {PRICING_CONSTANTS.cupOemPriceExTax}円 税別）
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
                    <p className="text-sm font-bold">業務用2L（3本〜）</p>
                    <p className="mt-0.5 text-xs">
                      {courseId === "seal_only"
                        ? "プラン②でお選びいただけます"
                        : "店内デザート提供に（2L 4,000円 税別・約24皿分）"}
                    </p>
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-[#faf8f4] p-4 sm:p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <label htmlFor="oem-selling-price" className="text-ink text-sm font-bold">
                    3. 想定販売価格（税込）
                  </label>
                  <span className="text-brand shrink-0 text-2xl font-bold whitespace-nowrap tabular-nums">
                    {sellingPrice.toLocaleString("ja-JP")}
                    <span className="text-sm">円</span>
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
                  className="slider-brand mt-3.5 h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-gray-200"
                />
                <div className="text-ink-muted mt-1.5 flex justify-between text-xs tabular-nums">
                  <span>{minSlider}円</span>
                  <span>目安：{formatId === "bulk" ? "1皿 550円前後" : "1個 600円前後"}</span>
                  <span>{maxSlider}円</span>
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
                      <span className="text-ink-light">
                        定番アイスの納品と一緒に試作品を受け取る（試作の送料0円）
                      </span>
                    </label>
                  </div>
                )}
              </div>
            </div>

            {/* 右側：結果パネル */}
            <div className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 sm:p-7 lg:col-span-5">
              <div className="space-y-4">
                <h3 className="text-ink text-lg font-bold">
                  1{result.servingUnitLabel}
                  {formatId === "bulk" ? "（約80ml）" : ""}あたりの収支と初回費用の目安
                </h3>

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
                      粗利率 {result.storeGrossMarginPercent}%
                    </motion.div>
                  </div>
                  <div className="text-ink-light mt-2 flex justify-between text-xs tabular-nums">
                    <span>送料込仕入（税抜）：約{result.unitCostExTaxRecommended}円</span>
                    <span className="text-brand font-bold">
                      1{result.servingUnitLabel}の粗利（税抜）：約{result.unitGrossProfitExTax}円
                    </span>
                  </div>
                </div>

                <div className="border-brand/25 bg-brand/5 rounded-2xl border p-4 text-center">
                  <p className="text-brand text-xs font-bold">
                    {result.recommendedLotLabel}販売時の粗利目安（税抜）
                  </p>
                  <p className="text-brand mt-1 font-bold tabular-nums">
                    <span className="text-sm">約 </span>
                    <span className="text-3xl">
                      {result.recommendedLotProfitExTax.toLocaleString("ja-JP")}
                    </span>
                    <span className="ml-0.5 text-sm">円</span>
                  </p>
                </div>

                <div className="space-y-2 rounded-2xl bg-[#faf8f4] p-4 text-xs">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-ink-light">初回試作費用（開発費＋梱包・送料／税込）</span>
                    <span className="text-ink shrink-0 text-base font-bold tabular-nums">
                      {result.initialTrialTotalTaxIncl.toLocaleString("ja-JP")}円
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-ink-light">
                      初回最小ロット（{formatId === "cup" ? "60個" : "6L"}・送料込／税込）
                    </span>
                    <span className="text-ink shrink-0 text-base font-bold tabular-nums">
                      {result.firstLotTotalTaxIncl.toLocaleString("ja-JP")}円
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 border-t border-gray-200/80 pt-2">
                    <span className="text-ink font-bold">初回お届けまでの合計目安（税込）</span>
                    <span className="text-brand shrink-0 text-lg font-bold tabular-nums">
                      {result.initialGrandTotalTaxIncl.toLocaleString("ja-JP")}円
                    </span>
                  </div>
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
                      regionKey,
                      simulatorSummary: `【試算条件】${selectedCourse.shortTitle} ／ ${
                        formatId === "bulk" ? "業務用2L" : "100mlカップ"
                      } ／ 想定売価 税込${sellingPrice.toLocaleString("ja-JP")}円／1${result.servingUnitLabel}`,
                    })
                  }
                  className="bg-cta hover:bg-cta-hover min-h-12 w-full cursor-pointer rounded-full px-4 py-3 text-xs font-bold whitespace-nowrap text-white transition-colors sm:px-5 sm:text-sm"
                >
                  この条件（{formatId === "bulk" ? "業務用2L" : "100mlカップ"}）で相談する
                </button>
                <p className="text-ink-muted mt-2 text-[11px] leading-relaxed">
                  天面シールのデザイン・印刷費と、プラン②の主役素材の費用は含みません。
                </p>
              </div>
            </div>
          </div>

          {/* 送料一覧 */}
          <details className="group mt-5 rounded-2xl border border-stone-200/90 bg-white px-5 py-3.5">
            <summary className="text-ink flex cursor-pointer list-none items-center justify-between text-xs font-bold sm:text-sm [&::-webkit-details-marker]:hidden">
              <span>地域別の送料を見る（冷凍便）</span>
              <ChevronDown
                className="text-brand h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="mt-4 grid grid-cols-1 gap-5 border-t border-gray-100 pt-4 lg:grid-cols-12">
              <div className="overflow-x-auto lg:col-span-7">
                <table className="w-full text-left text-xs whitespace-nowrap">
                  <thead className="bg-[#f7f3ec]">
                    <tr>
                      <th scope="col" className="p-2 font-bold">
                        地域（福岡発・税込）
                      </th>
                      <th scope="col" className="p-2 text-right font-bold">
                        60サイズ（試作）
                      </th>
                      <th scope="col" className="p-2 text-right font-bold">
                        100サイズ（60〜120個/6L）
                      </th>
                      <th scope="col" className="p-2 text-right font-bold">
                        120サイズ（12L）
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {SHIPPING_REGIONS.map((r) => (
                      <tr key={r.key}>
                        <th scope="row" className="p-2 font-medium text-gray-800">
                          {r.label}
                        </th>
                        <td className="p-2 text-right tabular-nums">
                          {r.coolFareTaxIncl.size60.toLocaleString("ja-JP")}円
                        </td>
                        <td className="text-brand p-2 text-right font-bold tabular-nums">
                          {r.coolFareTaxIncl.size100.toLocaleString("ja-JP")}円
                        </td>
                        <td className="p-2 text-right tabular-nums">
                          {r.coolFareTaxIncl.size120.toLocaleString("ja-JP")}円
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="text-ink-light space-y-2 text-xs leading-relaxed lg:col-span-5">
                <li>カップ60〜120個、または業務用2L×3本は、100サイズ1箱に入ります。</li>
              </ul>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
