"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "ヴィーガンでないお客様にも喜ばれますか？",
    a: "はい。福岡市で営むスイーツ店「SoyStories」でも、ヴィーガンではない多くのお客様から「普通のアイスより好き」と言っていただいています。乳脂肪ゼロで、後味は軽やか。国産米粉を使った独自製法で、氷っぽさのないなめらかな口どけに仕上げています。お店全体の評価は、Googleマップで★4.7、HappyCow（ヴィーガン対応のお店を探せる世界的な口コミサイト）で5.0です。",
  },
  {
    q: "アレルゲンの管理はどうしていますか？",
    a: "全11種とも乳・卵・小麦・白砂糖不使用。卵・乳・小麦を持ち込まない専用工房で作っています。工房への持ち込みがある特定原材料等はナッツ類のみです。味により大豆・アーモンド・もも・りんごを含みますので、アレルギーのあるお客様にお出しする際は、味ごとの原材料をご確認ください。",
  },
  {
    q: "ベースの植物性ミルクや、アルコール・五葷の使用について教えてください。",
    a: "抹茶・ほうじ茶・バニラ2種・アールグレイは豆乳、ショコラはアーモンドミルク、フルーツ系5種は果実とココナッツがベースです。定番11種は、香り付けのバニラ香料にアルコールを含みます。アルコールを避けている方にお出しする際はご注意ください。ねぎ・にんにくなどの五葷は、全11種とも使っていません。全原材料は商品ラインナップの各カードに載せています。詳しい基準は、味ごとに個別にお答えします。",
  },
  {
    q: "最小の注文数と、オリジナル商品（OEM）の条件は？",
    a: "業務用バルクは合計4L（1L×4本、2L×2本など）から。物販用の100ml個食カップ（税別300円）は60個からで、どちらも味は自由に選べます。貴店オリジナルの天面シールを貼ったカップは、開発費0円、1つの味につき60個から。貴店の素材を使った味づくりは、カップ60個または業務用6Lから承ります。",
  },
  {
    q: "納期とお支払い方法は？",
    a: "ご注文から通常5営業日前後で、クール冷凍便にて発送します。無料サンプル6個は、原則お申し込みの翌営業日に発送（年内は12/31まで、年明けは1/3から）。お支払いは納品月の月末締め、翌月末の請求書払い（銀行振込）です。",
  },
  {
    q: "メニュー表にはどう書けばいいですか？",
    a: "「クラフトアイス（乳・卵・小麦・白砂糖不使用）」や「植物性クラフトアイス添え」のように、素材の特徴をひと言添える書き方が好評です。お料理やお菓子の雰囲気に合わせてお使いください。",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200/80 last:border-b-0">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="group flex w-full cursor-pointer items-center justify-between py-5 text-left focus:outline-none"
      >
        <span className="text-ink pr-6 font-sans text-sm font-bold sm:text-base">{q}</span>
        <span
          className={`text-brand flex-shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <ChevronDown size={18} strokeWidth={1.8} />
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" as const }}
            className="overflow-hidden"
          >
            <div className="text-ink-light pr-6 pb-5 font-sans text-xs leading-[1.85] sm:text-sm">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  return (
    <section id="faq" className="bg-bg-white scroll-mt-20 py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="mb-8 md:text-center">
          <h2 className="text-ink font-serif text-2xl font-bold sm:text-3xl">よくいただくご質問</h2>
        </div>

        <div className="rounded-2xl border border-stone-200/80 bg-[#fafaf8] px-5 sm:px-7">
          {faqs.map((faq) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
