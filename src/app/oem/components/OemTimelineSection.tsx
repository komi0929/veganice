const TIMELINE_STEPS = [
  {
    step: "STEP 1",
    duration: "2〜3営業日",
    title: "無料相談・お見積り確認",
    shortDesc: "ご希望を伺い、お見積り条件や仕様・スケジュール目安をメールでご案内します。",
  },
  {
    step: "STEP 2",
    duration: "正式ご発注後",
    title: "専用フォーム提出・試作確認",
    shortDesc:
      "ご発注確定後に専用お手続きフォームをご案内します（プラン②は試作サンプル最大2回まで開発費内で仕上げます）。",
  },
  {
    step: "STEP 3",
    duration: "確定・ご準備",
    title: "シールご手配（カップ時）",
    shortDesc:
      "専用お手続きフォームの手配ガイド（ソフト不要でロゴ画像1枚から注文できる印刷会社案内・.ai台紙つき）に沿ってシールをご手配いただきます。",
  },
  {
    step: "STEP 4",
    duration: "最短約1か月〜",
    title: "製造・冷凍便でお届け",
    shortDesc: "専用工房で製造し全国へお届け。2回目以降は専用ページからいつでも追加注文できます。",
  },
] as const;

export default function OemTimelineSection() {
  return (
    <section id="timeline" className="bg-bg-white scroll-mt-16 py-16 sm:py-22">
      <span id="specs" className="-mt-16 block pt-16" aria-hidden="true" />
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <h2 className="text-ink font-serif text-2xl leading-snug font-bold tracking-[-0.02em] sm:text-3xl">
            お届けまでの4ステップ
          </h2>
          <p className="text-ink-muted mt-2 text-xs sm:text-sm">
            ご相談から初回のお届けまで最短約1か月です
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TIMELINE_STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col rounded-2xl border border-stone-200/90 bg-[#fafaf8] p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-brand text-xs font-bold tracking-wider">{item.step}</span>
                <span className="text-ink-muted text-xs">{item.duration}</span>
              </div>
              <h3 className="text-ink mt-2.5 font-serif text-base font-bold">{item.title}</h3>
              <p className="text-ink-light mt-1.5 text-xs leading-[1.75]">{item.shortDesc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
