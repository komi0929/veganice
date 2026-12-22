"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { FLAVOR_SPECS } from "@/app/data/flavorSpecs";
import { dispatchOemIntent } from "../lib/oemInteraction";

interface OemFlavorItem {
  name: string;
  image: string;
  category: "soy_base" | "fruit_soy_free" | "nut_base";
  popularBadge?: string;
}

const OEM_FLAVOR_LIST: readonly OemFlavorItem[] = [
  {
    name: "UMAMIバニラ",
    image: "/images/flavors/umami_vanilla.png",
    category: "soy_base",
    popularBadge: "人気1位",
  },
  {
    name: "抹茶",
    image: "/images/flavors/matcha.png",
    category: "soy_base",
    popularBadge: "人気2位",
  },
  {
    name: "ショコラ",
    image: "/images/flavors/chocolate.png",
    category: "nut_base",
    popularBadge: "人気3位",
  },
  {
    name: "バニラココナッツ",
    image: "/images/flavors/vanilla_coconut.png",
    category: "soy_base",
  },
  {
    name: "ほうじ茶",
    image: "/images/flavors/houjicha.png",
    category: "soy_base",
  },
  {
    name: "アールグレイ",
    image: "/images/flavors/earl_gray.png",
    category: "soy_base",
  },
  {
    name: "マンゴー",
    image: "/images/flavors/mango.png",
    category: "fruit_soy_free",
  },
  {
    name: "ミックスベリー",
    image: "/images/flavors/berry_mix.png",
    category: "fruit_soy_free",
  },
  {
    name: "りんご",
    image: "/images/flavors/apple.png",
    category: "fruit_soy_free",
  },
  {
    name: "もも",
    image: "/images/flavors/peach.png",
    category: "fruit_soy_free",
  },
  {
    name: "ドラゴンフルーツ",
    image: "/images/flavors/dragon_fruit.png",
    category: "fruit_soy_free",
  },
] as const;

export default function OemFlavorsCatalogSection() {
  return (
    <section id="flavors" className="scroll-mt-16 bg-[#f7f3ec] py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold tracking-[-0.02em] sm:text-3xl">
          定番の11種類
        </h2>
        <p className="text-ink-light mt-2 text-sm">プラン①は、この中から味をお選びいただけます。</p>

        <ul className="mt-6 grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-4 lg:grid-cols-6">
          {OEM_FLAVOR_LIST.map((item) => (
            <li key={item.name} className="text-center">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-white">
                <Image
                  src={item.image}
                  alt={`${item.name}のアイス`}
                  fill
                  sizes="(max-width: 640px) 30vw, 150px"
                  className="object-contain p-2"
                />
              </div>
              <p className="text-ink mt-2 text-xs leading-snug font-bold sm:text-sm">{item.name}</p>
              {item.popularBadge && (
                <p className="text-brand text-xs font-bold">{item.popularBadge}</p>
              )}
            </li>
          ))}
        </ul>

        <details className="group mt-6 rounded-2xl border border-stone-200/90 bg-white px-5 py-3.5">
          <summary className="text-ink flex cursor-pointer list-none items-center justify-between text-sm font-bold [&::-webkit-details-marker]:hidden">
            原材料とアレルゲンを見る
            <ChevronDown
              className="text-brand h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <ul className="mt-3 divide-y divide-stone-100 border-t border-stone-100">
            {OEM_FLAVOR_LIST.map((item) => {
              const spec = FLAVOR_SPECS[item.name];
              if (!spec) return null;
              return (
                <li key={item.name} className="text-ink-light py-3 text-xs leading-relaxed">
                  <p className="text-ink text-sm font-bold">
                    {item.name}
                    {item.category === "fruit_soy_free" && (
                      <span className="text-brand ml-2 text-xs">豆乳・ナッツ不使用</span>
                    )}
                  </p>
                  <p className="mt-1">原材料名：{spec.ingredients}</p>
                  <p>アレルゲン：{spec.allergens === "—" ? "表示対象なし" : spec.allergens}</p>
                  <p>
                    100mlあたり：{spec.nutrition.calories}、たんぱく質 {spec.nutrition.protein}
                    、脂質 {spec.nutrition.fat}、炭水化物 {spec.nutrition.carbs}、食塩相当量{" "}
                    {spec.nutrition.salt}
                  </p>
                </li>
              );
            })}
          </ul>
        </details>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-ink text-sm leading-relaxed font-bold">
            お好きな6個を、商品代0円でお試しいただけます（送料のみ着払い）。
          </p>
          <button
            type="button"
            onClick={() => dispatchOemIntent({ target: "contact", tab: "sample" })}
            className="border-brand text-brand hover:bg-brand/5 min-h-12 w-full shrink-0 cursor-pointer rounded-full border bg-white px-7 py-3 text-sm font-bold transition-colors sm:w-auto"
          >
            サンプル6個を試す
          </button>
        </div>
      </div>
    </section>
  );
}
