"use client";

import Image from "next/image";
import Link from "next/link";
import { PRICING_CONSTANTS, type OemCourseId } from "../data/oemSpecs";
import { dispatchOemIntent, type OemSelectableFormat } from "../lib/oemInteraction";

export default function OemCoursesSection() {
  const selectPlan = (courseId: OemCourseId, formatId: OemSelectableFormat) => {
    dispatchOemIntent({ target: "contact", tab: "oem", courseId, formatId });
  };

  return (
    <section id="courses" className="scroll-mt-16 bg-[#f7f3ec] py-16 sm:py-22">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <h2 className="text-ink font-serif text-2xl leading-snug font-bold tracking-[-0.02em] sm:text-3xl">
            選べる2つのプラン
          </h2>
          <p className="text-ink-light mt-2.5 text-xs sm:text-sm">
            「外側（フタシール）だけ貴社仕様にするか」「中身（味）からオリジナルで開発するか」でお選びいただけます
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
          {/* ── プラン①：外側だけオリジナル（既存味＋天面シールご支給） ── */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white">
            <div className="relative aspect-[16/10] w-full bg-[#faf8f4]">
              <Image
                src="/images/cup_seal_houjicha_real.jpg"
                alt="ご支給いただいた天面丸シールを貼った100mlオリジナルカップアイス"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 480px"
              />
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="text-brand text-xs font-bold">
                プラン①｜外側だけオリジナル（既存フレーバー使用）
              </p>
              <h3 className="text-ink mt-1.5 font-serif text-xl leading-snug font-bold sm:text-2xl">
                天面シールのご支給で、
                <span className="whitespace-nowrap">オリジナルカップ</span>をつくる
              </h3>

              <div className="mt-5 border-y border-stone-100 py-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-ink-muted text-xs font-bold">レシピ開発費</span>
                  <span className="text-brand font-bold tabular-nums">
                    <span className="text-3xl">0</span>
                    <span className="ml-0.5 text-sm">円</span>
                    <span className="text-ink-muted ml-1.5 text-xs font-normal">（試作なし）</span>
                  </span>
                </div>
                <p className="text-ink mt-2 text-sm font-bold tabular-nums">
                  100mlカップ：1味 60個から（1個 {PRICING_CONSTANTS.cupOemPriceExTax}円{" "}
                  <span className="text-ink-muted text-xs font-normal">
                    税別／税込目安 {PRICING_CONSTANTS.cupOemPriceTaxIncl}円
                  </span>
                  ）
                </p>
                <div className="mt-3 border-l-4 border-amber-500 bg-amber-50/80 px-3.5 py-2.5 text-xs leading-relaxed">
                  <p className="text-ink font-bold">
                    天面シールはお客様ご手配（デザイン・印刷は弊社では行いません）
                  </p>
                  <p className="text-ink-light mt-1">
                    そのぶん、通常の定番カップ（税別{PRICING_CONSTANTS.cupBasePriceExTax}円／税込
                    {PRICING_CONSTANTS.cupBasePriceTaxIncl}円）から
                    <strong className="text-ink font-bold">
                      シール代分（1個あたり税込{PRICING_CONSTANTS.cupStickerDiscountTaxIncl}
                      円）をお値引き
                    </strong>
                    した価格でご提供しています。お預かりしたシールを弊社で貼付して納品します。
                  </p>
                </div>
              </div>

              <p className="text-ink-light mt-4 text-xs leading-[1.8] sm:text-sm">
                当社の定番11フレーバーから味を選び、お客様にご支給いただいた天面シールをフタに貼って仕上げるプランです。試作なしで手軽にオリジナル仕様のカップアイスを作れます。
              </p>

              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={() => selectPlan("seal_only", "cup")}
                  className="bg-brand hover:bg-brand-dark min-h-12 w-full cursor-pointer rounded-full px-6 py-3 text-sm font-bold text-white transition-colors"
                >
                  プラン①で相談・見積りする
                </button>
              </div>
            </div>
          </article>

          {/* ── プラン②：中身も外もオリジナル（食材ご提供＋専用レシピ開発） ── */}
          <article className="border-brand flex flex-col overflow-hidden rounded-2xl border-2 bg-white">
            <div className="relative aspect-[16/10] w-full bg-[#faf8f4]">
              <Image
                src="/images/strawberry_harvest_ac.jpg"
                alt="ご指定の果物やお茶などから開発するオリジナルアイス"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 480px"
              />
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="text-brand text-xs font-bold">
                プラン②｜中身も外もオリジナル（カップ・業務用バルク両対応）
              </p>
              <h3 className="text-ink mt-1.5 font-serif text-xl leading-snug font-bold sm:text-2xl">
                ご指定の食材から、
                <span className="whitespace-nowrap">オリジナルアイス</span>を開発する
              </h3>

              <div className="mt-5 border-y border-stone-100 py-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-ink-muted text-xs font-bold">専用レシピ開発費</span>
                  <span className="text-brand font-bold tabular-nums">
                    <span className="text-3xl">30,000</span>
                    <span className="ml-0.5 text-sm">円</span>
                    <span className="text-ink-muted ml-1 text-xs font-normal">（税別）</span>
                  </span>
                </div>
                <p className="text-ink-muted mt-1 text-xs leading-relaxed">
                  ＋ ご指定の主役食材は無償ご支給 ／ 試作時の原材料費・クール便送料は実費ご負担
                </p>
                <div className="text-ink mt-2 space-y-0.5 text-sm font-bold tabular-nums">
                  <p>
                    100mlカップ：60個〜（1個{" "}
                    <span className="whitespace-nowrap">
                      {PRICING_CONSTANTS.cupOemPriceExTax}円{" "}
                      <span className="text-ink-muted text-xs font-normal">税別</span>
                    </span>
                    ）
                  </p>
                  <p>
                    業務用2Lバルク：6L＝2L×3本〜（1本{" "}
                    <span className="whitespace-nowrap">
                      {PRICING_CONSTANTS.bulk2LPriceExTax.toLocaleString("ja-JP")}円{" "}
                      <span className="text-ink-muted text-xs font-normal">税別</span>
                    </span>
                    ）
                  </p>
                </div>
              </div>

              <p className="text-ink-light mt-4 text-xs leading-[1.8] sm:text-sm">
                ご指定の食材（例：いちご等の果物、抹茶・ほうじ茶、焙煎コーヒーなど／試作の食材目安：約400〜800g〜）をご提供いただき、専用レシピを開発するプランです。試作サンプルを2回まで作成でき、1回目のご試食後に味の微調整をして2回目の試作まで開発費内で仕上げます。
              </p>

              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={() => selectPlan("custom_recipe", "both")}
                  className="bg-cta hover:bg-cta-hover min-h-12 w-full cursor-pointer rounded-full px-6 py-3 text-sm font-bold text-white transition-colors"
                >
                  プラン②で相談・見積りする
                </button>
              </div>
            </div>
          </article>
        </div>

        <p className="text-ink-light mt-6 text-center text-xs sm:text-sm">
          定番品をそのまま仕入れられる
          <Link
            href="/wholesale"
            className="text-brand mx-1 font-bold underline underline-offset-4"
          >
            定番11フレーバーの業務用卸（最小4L〜）
          </Link>
          もございます。
        </p>
      </div>
    </section>
  );
}
