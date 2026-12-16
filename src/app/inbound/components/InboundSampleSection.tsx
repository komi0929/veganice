import Image from "next/image";
import WholesaleContactCard from "@/app/components/wholesale/WholesaleContactCard";
import type { SampleFlavorName } from "@/app/components/SampleFlavorPicker";

const INBOUND_PRESET_FLAVORS: readonly SampleFlavorName[] = [
  "UMAMIバニラ",
  "抹茶",
  "ほうじ茶",
  "バニラココナッツ",
  "ショコラ",
  "もも",
];

const badges = [
  "全11種から6個おためし（商品代 0円・送料のみ着払い）",
  "原則お申し込みの翌日に専用工房から発送",
  "最小4L〜（個食カップは60個〜）必要な時だけ都度注文",
] as const;

export default function InboundSampleSection() {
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
              海外のお客様に喜ばれる味かどうか、まずは6個
              <span className="whitespace-nowrap">お確かめください。</span>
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
              alt="無料試食サンプル100mlカップ"
              fill
              sizes="144px"
              className="object-cover"
            />
          </div>
        </div>

        <WholesaleContactCard
          source="inbound"
          companyLabel="お店・施設の名前"
          contactNameLabel="お名前"
          companyPlaceholder="例：甘味処〇〇 ／ 〇〇茶房 ／ カフェ〇〇"
          emailPlaceholder="example@cafe.jp"
          addressPlaceholder="都道府県・市区町村・番地"
          deliveryNotePlaceholder="例：14〜17時受取希望／水曜定休など"
          notesLabel="お店の業態・試したい出し方・確認したい点"
          notesPlaceholder="例：抹茶パフェや焼き菓子の添えアイスとして、海外のお客様向けに試したいです。"
          inquiryPlaceholder="お取引条件や納期、食べ歩き用100mlカップ・お店ロゴOEMなどお気軽にご記入ください。"
          presetTitle="おすすめ6種"
          presetDescription="海外のお客様に人気の和茶・国産ももと定番6種（UMAMIバニラ・抹茶・ほうじ茶・バニラココナッツ・ショコラ・もも）"
          presetFlavors={INBOUND_PRESET_FLAVORS}
        />
      </div>
    </section>
  );
}
