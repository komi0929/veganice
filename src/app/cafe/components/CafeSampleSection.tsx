import Image from "next/image";
import WholesaleContactCard from "@/app/components/wholesale/WholesaleContactCard";
import type { SampleFlavorName } from "@/app/components/SampleFlavorPicker";

const CAFE_PRESET_FLAVORS: readonly SampleFlavorName[] = [
  "UMAMIバニラ",
  "抹茶",
  "バニラココナッツ",
  "アールグレイ",
  "マンゴー",
  "ミックスベリー",
];

const badges = [
  "商品代0円（クール便の送料のみ着払い）",
  "原則、お申し込みの翌日に発送",
  "ご注文は必要なときに4Lから（100mlカップは60個から）",
] as const;

export default function CafeSampleSection() {
  return (
    <section id="contact-form" className="scroll-mt-14 bg-[#f7f3ec] py-12 sm:py-18">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-brand mb-1.5 inline-flex items-center gap-2 font-sans text-xs font-bold tracking-wider">
              <span className="bg-brand inline-block h-px w-5" aria-hidden="true" />
              無料試食サンプル（6個）
            </p>
            <h2 className="text-ink font-serif text-2xl leading-snug font-bold sm:text-3xl">
              まずは6個、お店のお菓子や珈琲と一緒に
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {badges.map((b) => (
                <li
                  key={b}
                  className="text-ink inline-flex items-center gap-1.5 rounded-full border border-stone-200/80 bg-white px-3 py-1 font-sans text-xs font-bold"
                >
                  <span className="text-brand" aria-hidden="true">
                    ✓
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative hidden h-24 w-36 shrink-0 overflow-hidden rounded-2xl border border-stone-200/80 bg-white md:block">
            <Image
              src="/images/cup_seal_choco_real.jpg"
              alt="無料試食サンプルの100mlカップ"
              fill
              sizes="144px"
              className="object-cover"
            />
          </div>
        </div>

        <WholesaleContactCard
          source="cafe"
          companyLabel="店舗名"
          contactNameLabel="ご担当者名"
          companyPlaceholder="例：カフェ〇〇 ／ 米粉ドーナツ〇〇 ／ 焼菓子店〇〇"
          emailPlaceholder="example@cafe.jp"
          addressPlaceholder="都道府県・市区町村・番地・建物名"
          deliveryDescription="受け取りやすい曜日・時間をお知らせください。"
          deliveryNotePlaceholder="例：火曜定休、15時以降は不在"
          notesLabel="業態・試したい使い方・ご質問"
          notesPlaceholder="例：焼き菓子に添えるアイスと、100mlカップの販売を検討中"
          inquiryPlaceholder="取引条件、100mlカップ、オリジナル天面シールのことなど、お気軽にどうぞ。"
          presetTitle="おすすめ6種"
          presetDescription="焼き菓子やフロートに合わせやすい6種（UMAMIバニラ・抹茶・バニラココナッツ・アールグレイ・マンゴー・ミックスベリー）"
          presetFlavors={CAFE_PRESET_FLAVORS}
        />
      </div>
    </section>
  );
}
