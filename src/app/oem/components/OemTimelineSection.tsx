const TIMELINE_STEPS = [
  {
    step: "STEP 1",
    duration: "2〜3営業日",
    title: "無料相談・お見積り",
    shortDesc: "ご希望の用途や素材を伺い、お見積りと味の方向性をご案内します。",
  },
  {
    step: "STEP 2",
    duration: "プラン②のみ",
    title: "食べ比べ試作",
    shortDesc: "配合違いの2案×各3個（計6個）をお届けし、理想の味に仕上げます。",
  },
  {
    step: "STEP 3",
    duration: "確定・ご準備",
    title: "味とデザインの決定",
    shortDesc: "味を確定し、個食カップの場合はフタ用の丸シールをご用意いただきます。",
  },
  {
    step: "STEP 4",
    duration: "最短約1か月〜",
    title: "製造・全国へ冷凍発送",
    shortDesc: "専用工房で製造し全国へお届け。2回目以降は専用ページからいつでも追加注文できます。",
  },
] as const;

export default function OemTimelineSection() {
  return (
    <section id="timeline" className="bg-bg-white scroll-mt-16 py-14 sm:py-20">
      <span id="specs" className="-mt-16 block pt-16" aria-hidden="true" />
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <p className="text-brand text-xs font-bold tracking-wider">お届けまでの流れ</p>
          <h2 className="text-ink mt-2 font-serif text-2xl leading-snug font-bold sm:text-3xl">
            ご相談から最短約1か月でお届けします。
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TIMELINE_STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col rounded-2xl border border-stone-200/80 bg-[#fafaf8] p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-brand text-xs font-bold tracking-wider">{item.step}</span>
                <span className="text-ink-muted text-xs">{item.duration}</span>
              </div>
              <h3 className="text-ink mt-2.5 font-serif text-base font-bold">{item.title}</h3>
              <p className="text-ink-light mt-1.5 text-xs leading-relaxed">{item.shortDesc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
