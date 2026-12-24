import WholesaleContactCard from "@/app/components/wholesale/WholesaleContactCard";

export default function RetailSampleSection() {
  return (
    <section id="contact-form" className="scroll-mt-14 bg-[#f7f3ec] py-12 sm:py-18">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-ink font-serif text-2xl leading-snug font-bold sm:text-3xl">
          まずは無料サンプルでお試しください
        </h2>
        <p className="text-ink-light mt-2.5 mb-6 font-sans text-sm leading-relaxed">
          おすすめの6種類を1個ずつお届けします。お好きな味をお選びいただくことも可能です。商品代は無料、送料のみ着払いでお願いしております。
        </p>
        <WholesaleContactCard
          source="retail"
          companyLabel="お店・会社のお名前"
          companyPlaceholder="例：〇〇菓子店 ／ 〇〇茶舗 ／ 〇〇物産館"
          emailPlaceholder="info@example.jp"
          addressPlaceholder="都道府県・市区町村・番地・建物名"
          deliveryNotePlaceholder="例：火曜定休、14〜16時が受け取りやすいです"
          notesLabel="ご検討中のこと・ご質問"
          notesPlaceholder="例：オリジナルシールでの販売を考えています。"
          inquiryPlaceholder="例：最初に仕入れる味の組み合わせを相談したいです。"
          presetTitle="おすすめ6種"
          presetDescription="UMAMIバニラ・抹茶・ほうじ茶・ショコラ・マンゴー・ミックスベリーを1個ずつ"
          presetFlavors={[
            "UMAMIバニラ",
            "抹茶",
            "ほうじ茶",
            "ショコラ",
            "マンゴー",
            "ミックスベリー",
          ]}
        />
      </div>
    </section>
  );
}
