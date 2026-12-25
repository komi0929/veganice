import Image from "next/image";
import { WHOLESALE_FACTS } from "@/app/data/wholesaleFacts";

export default function RetailHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#ececeb] pt-14 md:flex md:min-h-[660px] md:items-center md:pt-16 xl:min-h-[740px]">
      <div className="relative aspect-[5/4] w-full md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[74%]">
        <Image
          src="/images/gelato_cup_tower.jpg"
          alt="フタにシールを貼った100mlカップアイス。ドラゴンフルーツ、もも、バニラココナッツ、ほうじ茶、抹茶、りんご"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 74vw"
          className="object-cover object-right md:object-[center_45%]"
        />
        <div
          className="absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-[#ececeb] to-transparent md:block"
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-6 pb-11 md:px-8 md:py-16">
        <div className="md:max-w-[460px]">
          <p className="text-brand mb-2 font-sans text-[13px] font-bold sm:text-sm">
            菓子店・お茶屋さん・お土産店の店頭販売に
          </p>
          <h1 className="text-ink font-serif text-[clamp(24px,7.4vw,38px)] leading-[1.5] font-bold md:text-[38px]">
            <span className="-ml-[0.5em] block whitespace-nowrap">「これでヴィーガン？」と</span>
            <span className="block">驚かれるカップアイス</span>
          </h1>
          <p className="text-ink mt-4 font-sans text-[15px] leading-[1.9] sm:text-base">
            福岡市のスイーツ店「SoyStories（ソイストーリーズ）」が自社工房で作る、動物性の材料を使わないアイスです。乳・卵はもちろん、小麦と白砂糖も不使用。それでも、しっかり濃厚でなめらか。
          </p>
          <p className="text-ink mt-2.5 font-sans text-[15px] leading-[1.9] sm:text-base">
            卸価格は100mlカップ1個が税別300円、合計60個から。味は全11種類。お店の冷凍ケースに並べて、そのまま販売できます。
          </p>
          <a
            href="#contact-form"
            className="bg-cta hover:bg-cta-hover mt-6 flex w-full items-center justify-center rounded-full px-7 py-4 font-sans text-base font-bold text-white transition-colors sm:inline-flex sm:w-auto sm:px-10"
          >
            無料サンプル（6個）を申し込む
          </a>
          <p className="text-ink-light mt-2.5 font-sans text-xs leading-relaxed">
            {WHOLESALE_FACTS.ctaCaption}
          </p>
        </div>
      </div>
    </section>
  );
}
