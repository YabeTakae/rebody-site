// ==============================
// 仮の連絡先情報（確定したらここだけ差し替える）
// ==============================
const TEL_DISPLAY = "03-0000-0000";
const TEL_LINK = "tel:0300000000";
const LINE_ID = "@rebody-xxxx";
const LINE_URL = "https://line.me/R/ti/p/@rebody-xxxx";
const ADDRESS = "〒000-0000 東京都みなと丘区みなと丘1-2-3 みなと丘ビル3F";

const NAV_ITEMS = [
  { href: "#reasons", label: "Re:Bodyが選ばれる理由" },
  { href: "#price", label: "料金プラン" },
  { href: "#flow", label: "体験当日の流れ" },
  { href: "#faq", label: "よくあるご質問" },
];

const REASONS = [
  {
    icon: "🤝",
    title: "完全マンツーマン指導",
    body: "グループレッスンではなく、専属トレーナーがあなただけを担当。体力やその日の体調に合わせて、無理のないメニューをご提案します。",
  },
  {
    icon: "🌿",
    title: "完全予約制で、他の人の目が気にならない",
    body: "完全予約制なので、他の人の目を気にせずトレーニングに集中できます。「見られている気がして落ち着かない」という心配はいりません。",
  },
  {
    icon: "🧺",
    title: "シャワー・着替え完備で手ぶらでOK",
    body: "シャワーと着替えをご用意しているので、手ぶらでお越しいただけます。お仕事帰りやお買い物のついでに、気軽にお立ち寄りください。",
  },
  {
    icon: "🍚",
    title: "無理のない食事アドバイス付き",
    body: "トレーニングだけでなく、毎日の食事についてもアドバイス。「食べちゃダメ」ではなく、続けやすい工夫を一緒に考えます。",
  },
];

const PLANS: {
  name: string;
  detail?: string;
  price: string;
  unit: string;
  highlight?: boolean;
  badge?: string;
}[] = [
  {
    name: "体験トレーニング",
    detail: "（カウンセリング＋60分）",
    price: "3,300",
    unit: "円",
    highlight: true,
    badge: "まずはここから",
  },
  { name: "月4回プラン", price: "24,200", unit: "円/月" },
  { name: "月8回プラン", price: "44,000", unit: "円/月" },
];

const FLOW_STEPS = [
  {
    title: "ご来店・お着替え",
    body: "受付でお名前をお伝えください。ウェアやタオルはご用意していますので、更衣室でゆっくりお着替えください。",
  },
  {
    title: "カウンセリング",
    body: "これまでの運動経験や、お身体のお悩み、目標などをお聞きします。どんな小さなことでも気軽にお話しください。",
  },
  {
    title: "トレーニング",
    body: "カウンセリングをもとに、あなたに合ったメニューで体を動かします。きつすぎることはないので安心してください。",
  },
  {
    title: "ご案内",
    body: "今後のプランや通い方をご説明します。無理な勧誘はいたしませんので、ご自宅でゆっくりご検討いただけます。",
  },
];

const FAQS = [
  {
    q: "当日の来店時間、所要時間を教えてください。",
    a: "ご予約時間の10分前を目安にお越しください。カウンセリング・トレーニング・お着替えを含めて、全体で90分ほどです。",
  },
  {
    q: "体験レッスンの持ち物を教えてください。",
    a: "ウェア・シューズ・タオルはすべて無料でお貸ししていますので、手ぶらでお越しいただけます。お水だけお持ちいただくと安心です。",
  },
  {
    q: "運動経験がまったくなくても大丈夫ですか。",
    a: "はい、大丈夫です。Re:Bodyに通う方の多くが運動初心者の方です。ストレッチや簡単な動きから、少しずつ始めていきましょう。",
  },
  {
    q: "食事制限は厳しいですか。",
    a: "厳しい制限はしません。今の食生活をうかがったうえで、無理なく続けられる小さな工夫からご提案します。",
  },
];

// ==============================
// 共通パーツ
// ==============================

/** 申し込みボタン（押すとセクション7へスクロール） */
function ApplyButton({
  size = "lg",
  lead,
  className = "",
}: {
  size?: "sm" | "lg";
  /** ボタンの上に添える一言（例：無料カウンセリング付き） */
  lead?: string;
  className?: string;
}) {
  const sizes = {
    // ヘッダー用：スマホでも押しやすく、PCでは一回り大きく
    sm: "gap-1.5 px-5 py-2.5 text-sm md:px-7 md:py-3 md:text-base",
    // 本文用：スマホでは横幅いっぱい、PCでは大きなピル型
    lg: "w-full max-w-sm gap-3 px-10 py-5 text-xl md:w-auto md:max-w-none md:px-14 md:py-6 md:text-2xl",
  };
  const button = (
    <a
      href="#apply"
      className={`inline-flex items-center justify-center rounded-full bg-rose font-heading font-bold tracking-wide text-white shadow-xl shadow-rose/40 ring-4 ring-white/70 transition hover:bg-rose-dark hover:shadow-2xl motion-safe:hover:-translate-y-0.5 ${sizes[size]} ${className}`}
    >
      体験を申し込む
      <span
        aria-hidden
        className={`flex items-center justify-center rounded-full bg-white text-rose ${
          size === "lg" ? "h-8 w-8 text-lg md:h-9 md:w-9" : "h-5 w-5 text-xs"
        }`}
      >
        ›
      </span>
    </a>
  );
  if (!lead) return button;
  return (
    <div className="flex w-full flex-col items-center gap-2 md:w-auto">
      <p className="font-heading text-sm font-bold text-rose md:text-base">＼ {lead} ／</p>
      {button}
    </div>
  );
}

function SectionHeading({ en, ja }: { en: string; ja: string }) {
  return (
    <div className="mb-10 text-center md:mb-14">
      <p className="font-heading text-sm tracking-[0.2em] text-pink">{en}</p>
      <h2 className="mt-2 font-heading text-2xl font-bold md:text-3xl">{ja}</h2>
    </div>
  );
}

/** 仮画像（写真・地図が決まったら差し替え） */
function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-3xl bg-gradient-to-br from-beige to-pink/40 text-sm text-ink/60 ${className}`}
    >
      {label}
    </div>
  );
}

function LineIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 3C6.48 3 2 6.58 2 11c0 3.96 3.58 7.27 8.42 7.9.33.07.78.22.89.5.1.26.07.66.03.92l-.14.85c-.04.26-.2 1.01.89.55 1.09-.46 5.86-3.45 8-5.91C21.6 14.18 22 12.65 22 11c0-4.42-4.48-8-10-8Z" />
    </svg>
  );
}

// ==============================
// ページ本体
// ==============================

export default function Home() {
  return (
    <>
      {/* ① ヘッダー */}
      <header className="sticky top-0 z-40 border-b border-beige bg-cream/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <a href="#top" className="font-heading text-2xl font-bold tracking-wide">
            Re<span className="text-pink">:</span>Body
          </a>
          <nav className="hidden lg:block" aria-label="ページ内メニュー">
            <ul className="flex gap-7 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition hover:text-rose">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ApplyButton size="sm" />
        </div>
        {/* スマホ・タブレット用：横スクロールのメニュー */}
        <nav className="overflow-x-auto border-t border-beige lg:hidden" aria-label="ページ内メニュー（モバイル）">
          <ul className="flex w-max gap-5 px-5 py-2 text-xs">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="whitespace-nowrap">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top" className="flex-1">
        {/* ② ファーストビュー */}
        <section className="bg-gradient-to-b from-beige to-cream">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
            <div className="text-center md:text-left">
              <p className="inline-block rounded-full bg-white/70 px-4 py-1 text-sm">
                女性専用パーソナルジム
              </p>
              {/* キャッチコピー（仮） */}
              <h1 className="mt-5 font-heading text-3xl font-bold leading-snug md:text-[2.6rem] md:leading-snug">
                無理せず
                <br />
                自分の心地よいペースで
                <br />
                自分磨きしませんか
              </h1>
              <p className="mt-5 text-ink/80">
                「ジムは続かなかった」「何から始めればいいか分からない」
                <br className="hidden md:block" />
                そんな方こそ大歓迎です。がんばりすぎなくて大丈夫ですよ。
              </p>
              <div className="mt-10 flex flex-col items-center gap-3 md:items-start">
                <ApplyButton lead="無料カウンセリング付き" />
                <p className="text-sm text-ink/70">体験トレーニング 3,300円</p>
              </div>
            </div>
            <Placeholder label="メインビジュアル（仮画像）" className="aspect-[4/3] w-full" />
          </div>
        </section>

        {/* ③ 選ばれる理由 */}
        <section id="reasons" className="px-5 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <SectionHeading en="REASONS" ja="Re:Bodyが選ばれる理由" />
            {/* 見出しを1行に収めるため、2列はカード幅に余裕のある lg 以上だけにする */}
            <ul className="grid gap-6 lg:grid-cols-2">
              {REASONS.map((r, i) => (
                <li key={r.title} className="rounded-3xl bg-white p-6 shadow-sm shadow-ink/5 md:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-beige text-xl">
                      {r.icon}
                    </span>
                    <p className="font-heading text-sm text-pink">REASON {String(i + 1).padStart(2, "0")}</p>
                  </div>
                  {/* アイコンの横ではなく下に置き、カードの横幅いっぱいを見出しに使う */}
                  <h3 className="mt-4 font-heading text-base font-bold sm:text-lg">{r.title}</h3>
                  <p className="mt-3 text-[15px] text-ink/85">{r.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ④ 料金プラン */}
        <section id="price" className="bg-beige px-5 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <SectionHeading en="PRICE" ja="料金プラン" />
            <ul className="grid gap-6 md:grid-cols-3">
              {PLANS.map((p) => (
                <li
                  key={p.name}
                  className={`relative flex flex-col rounded-3xl bg-white p-8 text-center shadow-sm shadow-ink/5 ${
                    p.highlight ? "ring-2 ring-pink" : ""
                  }`}
                >
                  {p.badge && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-pink px-4 py-0.5 text-xs font-bold text-white">
                      {p.badge}
                    </span>
                  )}
                  <h3 className="font-heading text-xl font-bold">{p.name}</h3>
                  {p.detail && <p className="mt-1 text-sm text-ink/70">{p.detail}</p>}
                  <p className="mt-auto pt-6 font-heading">
                    <span className="text-4xl font-bold">{p.price}</span>
                    <span className="ml-1 text-sm">{p.unit}</span>
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-center text-xs text-ink/70">
              ※入会金22,000円。体験当日にご入会いただくと入会金は無料になります。
            </p>
            <div className="mt-12 flex justify-center">
              <ApplyButton lead="体験当日のご入会で入会金0円" />
            </div>
          </div>
        </section>

        {/* ⑤ 体験当日の流れ */}
        <section id="flow" className="px-5 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <SectionHeading en="FLOW" ja="体験当日の流れ" />
            <ol className="grid gap-6 md:grid-cols-4">
              {FLOW_STEPS.map((s, i) => (
                <li key={s.title} className="relative rounded-3xl bg-white p-7 shadow-sm shadow-ink/5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pink font-heading font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-[15px] text-ink/85">{s.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-center text-sm text-ink/70">所要時間は全体で約90分です。</p>
          </div>
        </section>

        {/* ⑥ よくあるご質問 */}
        <section id="faq" className="bg-beige px-5 py-20 md:py-28">
          <div className="mx-auto max-w-3xl">
            <SectionHeading en="FAQ" ja="よくあるご質問" />
            <div className="space-y-4">
              {FAQS.map((f) => (
                <details key={f.q} className="group rounded-3xl bg-white px-6 py-5 shadow-sm shadow-ink/5">
                  <summary className="flex cursor-pointer list-none items-start gap-3 font-bold [&::-webkit-details-marker]:hidden">
                    <span className="font-heading text-pink">Q.</span>
                    <span className="flex-1">{f.q}</span>
                    <span className="text-pink transition group-open:rotate-45" aria-hidden>
                      ＋
                    </span>
                  </summary>
                  <div className="mt-3 flex gap-3 border-t border-beige pt-3 text-[15px]">
                    <span className="font-heading font-bold text-rose">A.</span>
                    <p className="flex-1">{f.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ⑦ 体験申し込みの案内 */}
        <section id="apply" className="px-5 py-20 md:py-28">
          <div className="mx-auto max-w-4xl rounded-[2.5rem] bg-gradient-to-br from-pink/40 via-beige to-cream px-6 py-14 text-center shadow-sm md:px-16">
            <p className="font-heading text-sm tracking-[0.2em] text-rose">TRIAL</p>
            <h2 className="mt-2 font-heading text-2xl font-bold md:text-3xl">まずは体験トレーニングから</h2>
            <p className="mt-5">
              最初の一歩は、ちょっぴり勇気がいりますよね。
              <br className="hidden md:block" />
              でも大丈夫。トレーナーがやさしくお迎えします。
            </p>
            <p className="mx-auto mt-6 inline-block rounded-full bg-white px-6 py-2 font-bold text-rose">
              体験当日のご入会で入会金 0円
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-5 md:flex-row">
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full max-w-sm items-center justify-center gap-3 rounded-full bg-line px-8 py-5 font-heading text-xl font-bold text-white shadow-xl shadow-line/30 ring-4 ring-white/70 transition hover:opacity-90 motion-safe:hover:-translate-y-0.5 md:py-6"
              >
                <LineIcon className="h-7 w-7" />
                LINEで予約する
              </a>
              <a
                href={TEL_LINK}
                className="inline-flex w-full max-w-sm items-center justify-center gap-3 rounded-full bg-rose px-8 py-5 font-heading text-xl font-bold text-white shadow-xl shadow-rose/40 ring-4 ring-white/70 transition hover:bg-rose-dark motion-safe:hover:-translate-y-0.5 md:py-6"
              >
                <span aria-hidden>📞</span>
                電話で予約する
              </a>
            </div>
            <p className="mt-5 text-sm text-ink/70">
              お電話受付：{TEL_DISPLAY}（営業時間内）
            </p>
          </div>
        </section>

        {/* ⑧ アクセス・営業時間 */}
        <section id="access" className="bg-beige px-5 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <SectionHeading en="ACCESS" ja="アクセス・営業時間" />
            <div className="grid gap-8 md:grid-cols-2">
              <Placeholder label="地図（仮画像）" className="aspect-[4/3] w-full" />
              <dl className="space-y-4 rounded-3xl bg-white p-7 shadow-sm shadow-ink/5 md:p-9">
                {[
                  { dt: "最寄り駅", dd: "みなと丘駅から徒歩5分" },
                  { dt: "住所", dd: ADDRESS },
                  { dt: "営業時間", dd: "平日 10:00〜22:00 ／ 土日 9:00〜18:00" },
                  { dt: "定休日", dd: "不定休" },
                  { dt: "電話", dd: TEL_DISPLAY },
                  { dt: "LINE", dd: LINE_ID },
                ].map((row) => (
                  <div key={row.dt} className="flex flex-col gap-1 border-b border-beige pb-4 last:border-none last:pb-0 sm:flex-row sm:gap-6">
                    <dt className="w-24 shrink-0 font-bold text-pink">{row.dt}</dt>
                    <dd>{row.dd}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>

      {/* ⑨ フッター */}
      <footer className="bg-ink px-5 py-12 text-center text-cream">
        <a
          href={LINE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Re:Body 公式LINE"
          className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-line text-white transition hover:opacity-90"
        >
          <LineIcon className="h-6 w-6" />
        </a>
        <p className="mt-6 font-heading text-2xl font-bold">Re:Body</p>
        <p className="mt-1 text-sm text-cream/70">女性専用パーソナルジム</p>
        <p className="mt-8 text-xs text-cream/50">© Re:Body All Rights Reserved.</p>
      </footer>

      {/* 追従する予約ボタン（スマホは縦書きの細いボタン、PCは横長のボタン） */}
      <a
        href="#apply"
        className="fixed right-3 bottom-5 z-50 flex items-center gap-2 rounded-full bg-rose px-3 py-5 font-heading text-base font-bold tracking-widest text-white shadow-xl shadow-rose/40 ring-4 ring-white/80 transition [writing-mode:vertical-rl] hover:bg-rose-dark motion-safe:hover:-translate-y-0.5 md:right-8 md:bottom-8 md:px-8 md:py-4 md:text-lg md:tracking-normal md:[writing-mode:horizontal-tb]"
      >
        体験を申し込む
        <span aria-hidden className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-sm text-rose">
          ›
        </span>
      </a>
    </>
  );
}
