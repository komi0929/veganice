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
    <section id="courses" className="scroll-mt-16 bg-[#f7f3ec] py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <p className="text-brand text-xs font-bold tracking-wider">選べる2つの作り方</p>
          <h2 className="text-ink mt-2 font-serif text-2xl leading-snug font-bold sm:text-3xl">
            ロゴだけで手軽に始めるか、素材から一緒につくるか。
          </h2>
          <p className="text-ink-muted mt-2 text-xs sm:text-sm">
            どちらも定期ノルマなし・納品月末締め翌月末請求書払い
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
          {/* ── プラン①：フタにロゴシールを貼るだけ ── */}
          <article className="flex flex-col overflow-hidden rounded-3xl border border-stone-200/90 bg-white">
            <div className="relative aspect-[16/10] w-full bg-[#faf8f4]">
              <Image
                src="/images/cup_seal_houjicha_real.jpg"
                alt="オリジナル丸シールを貼った100mlカップアイス"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 480px"
              />
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="text-brand text-xs font-bold">プラン①｜一番かんたん・試作なし</p>
              <h3 className="text-ink mt-1.5 font-serif text-xl leading-snug font-bold sm:text-2xl">
                フタにロゴシールを貼るだけ
              </h3>

              <div className="mt-5 border-y border-stone-100 py-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-ink-muted text-xs font-bold">初期開発費</span>
                  <span className="text-brand text-3xl font-bold">¥0</span>
                </div>
                <p className="text-ink mt-1.5 text-sm font-bold">
                  100mlカップ 60個から（1個 税別 ¥{PRICING_CONSTANTS.cupOemPriceExTax}）
                </p>
              </div>

              <p className="text-ink-light mt-4 text-xs leading-[1.8] sm:text-sm">
                人気の定番11フレーバーから味を選び、フタ用の丸シールをご用意いただくだけ。食品表示ラベルは当社で側面に貼ってお届けします。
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

          {/* ── プラン②：こだわりの素材からつくる ── */}
          <article className="border-brand/50 ring-brand/15 flex flex-col overflow-hidden rounded-3xl border bg-white ring-2">
            <div className="relative aspect-[16/10] w-full bg-[#faf8f4]">
              <Image
                src="/images/strawberry_harvest_ac.jpg"
                alt="果物や茶葉などこだわりの素材からつくるオリジナルアイス"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 480px"
              />
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="text-brand text-xs font-bold">プラン②｜カップも業務用バルクも対応</p>
              <h3 className="text-ink mt-1.5 font-serif text-xl leading-snug font-bold sm:text-2xl">
                こだわりの素材から一緒につくる
              </h3>

              <div className="mt-5 border-y border-stone-100 py-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-ink-muted text-xs font-bold">試作開発費</span>
                  <span className="text-brand text-3xl font-bold">税別 ¥30,000</span>
                </div>
                <p className="text-ink mt-1.5 text-sm font-bold">
                  カップ 60個（税別 ¥{PRICING_CONSTANTS.cupOemPriceExTax}／個）または 2Lバルク
                  3本＝6L（税別 ¥{PRICING_CONSTANTS.bulk2LPriceExTax.toLocaleString("ja-JP")}／本）
                </p>
              </div>

              <p className="text-ink-light mt-4 text-xs leading-[1.8] sm:text-sm">
                果物・お茶・コーヒーなど、あなたの素材から専用レシピを開発（食べ比べ試作つき）。販売用の個食カップでも、お店で盛る業務用バルクでも注文できます。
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
          ロゴ変更なしでそのまま仕入れたい方向けに、
          <Link
            href="/wholesale"
            className="text-brand ml-1 font-bold underline underline-offset-4"
          >
            定番11種の業務用卸（最小4L〜）
          </Link>
          もございます。
        </p>
      </div>
    </section>
  );
}
