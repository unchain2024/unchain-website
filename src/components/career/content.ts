/**
 * All career-page copy, hardcoded per language.
 *
 * The Japanese strings are transcribed from the design files in `public/carrers`. The
 * English strings are what the language toggle shows on `/en/career` — the layout is
 * identical in both, only the words change.
 *
 * Nothing here is fetched, templated or baked into an image, so every string stays real,
 * selectable DOM text.
 *
 * Headings are arrays because the exports break them by hand: Japanese breaks anywhere,
 * so letting the browser wrap them would not reproduce the design's lines. Each entry is
 * one line as Figma drew it.
 *
 * Three of the exports' card paragraphs carry a stray mid-sentence space
 * ("プロジェクト を評価", "リモー ト ファースト", "エクイティ を付与") left over from a hard
 * wrap in whatever the copy was pasted from. They are dropped here, exactly as
 * `src/components/about/content.ts` drops the same artefact.
 */

export const hero = {
  ja: {
    heading: ["私たちと一緒に", "働きませんか？"],
    body: "日本の現場で培われた知恵を、次の世代へ。私たちは、働く人の声を聞き、その経験を仲間と分かち合えるAIをつくっています。",
  },
  en: {
    heading: ["Join our team."],
    body: "We want to pass the expertise developed in workplaces across Japan on to the next generation. We listen to people on the job and build AI that helps them share what they’ve learned with colleagues.",
  },
} as const;

export const why = {
  ja: {
    eyebrow: "WHY UNCHAIN",
    heading: ["大きな使命を、", "自分たちの手で。"],
    cards: [
      {
        id: "mission",
        title: "ミッションドリブン",
        body: "実際の組織と人々への影響で、プロジェクトを評価します。",
      },
      {
        id: "flexible",
        title: "柔軟な働き方",
        body: "東京とサンフランシスコを拠点とする、リモートファーストなチームです。",
      },
      {
        id: "equity",
        title: "共に成功する",
        body: "フルタイムメンバーには、意味のあるエクイティを付与します。",
      },
    ],
  },
  en: {
    eyebrow: "WHY UNCHAIN",
    heading: ["A mission", "we share."],
    cards: [
      {
        id: "mission",
        title: "Mission-driven",
        body: "We judge our work by the difference it makes to people and organisations.",
      },
      {
        id: "flexible",
        title: "Flexible by default",
        body: "We work remotely, with offices in Tokyo and San Francisco.",
      },
      {
        id: "equity",
        title: "We succeed together",
        body: "Every full-time employee receives equity in the company.",
      },
    ],
  },
} as const;

/** The department a role belongs to, and what the filter row offers. */
export type DeptKey = "all" | "engineering" | "sales" | "management" | "design";

/**
 * One opening. The lists below are empty while nothing is being hired for — the section
 * keeps its chips and falls back to `empty` — so the shape is spelled out here rather than
 * inferred from the entries.
 */
export type Role = {
  id: string;
  dept: Exclude<DeptKey, "all">;
  badge: string;
  title: string;
  location: string;
};

export const roles = {
  ja: {
    eyebrow: "OPEN POSITIONS",
    heading: ["募集中のポジ", "ション"],
    filters: [
      { key: "all", label: "すべて" },
      { key: "engineering", label: "エンジニアリング" },
      { key: "sales", label: "セールス" },
      { key: "management", label: "マネジメント" },
      { key: "design", label: "デザイン" },
    ],
    /** Shown when a department has nothing open; the export draws no such state. */
    empty: "この職種で募集中のポジションはありません。",
    /** Announced to screen readers on each row's button. */
    open: "このポジションに応募する",
    items: [] as readonly Role[],
  },
  en: {
    eyebrow: "OPEN POSITIONS",
    heading: ["Open", "positions"],
    filters: [
      { key: "all", label: "All" },
      { key: "engineering", label: "Engineering" },
      { key: "sales", label: "Sales" },
      { key: "management", label: "Management" },
      { key: "design", label: "Design" },
    ],
    empty: "There are no open positions in this department right now.",
    open: "Apply for this role",
    items: [] as readonly Role[],
  },
} as const;

/**
 * The application panel a role row opens.
 *
 * The exports stop at the row — there is no drawing of an application form — so this is
 * the page's one piece of chrome the design does not fix. It keeps the form that was on
 * the page before, restyled in the exports' own tokens (white card, #E9EAEB hairline,
 * #D5D7DA controls, the CTA banner's black pill) rather than inventing any.
 */
export const apply = {
  ja: {
    title: "このポジションに応募",
    role: "応募ポジション",
    name: "氏名",
    namePlaceholder: "お名前",
    email: "メールアドレス",
    emailPlaceholder: "you@email.com",
    note: "カバーレター",
    notePlaceholder: "このポジションに興味を持った理由をお聞かせください...",
    consent: "個人情報の取り扱いに同意します",
    submit: "応募する",
    sending: "送信中...",
    close: "閉じる",
    doneTitle: "応募を受け付けました",
    doneBody: "ご応募ありがとうございます。5営業日以内に選考結果をご連絡いたします。",
    failed: "送信できませんでした。時間をおいて再度お試しください。",
  },
  en: {
    title: "Apply for this position",
    role: "Role",
    name: "Full name",
    namePlaceholder: "Your full name",
    email: "Email",
    emailPlaceholder: "you@email.com",
    note: "Cover note",
    notePlaceholder: "Tell us why you're interested in this role...",
    consent: "I agree to the handling of my personal information",
    submit: "Submit application",
    sending: "Submitting...",
    close: "Close",
    doneTitle: "Application received",
    doneBody:
      "Thank you for applying. We'll review your application and get back to you within 5 business days.",
    failed: "Something went wrong. Please try again later.",
  },
} as const;

export const process = {
  ja: {
    eyebrow: "PROCESS",
    heading: ["選考プロセス"],
    steps: [
      {
        id: "application",
        title: "書類選考",
        body: "履歴書と、UNCHAINに興味を持った理由を簡潔にお送りください。",
      },
      {
        id: "intro",
        title: "カジュアル面談",
        body: "チームメンバーとの30分の会話で、お互いを知りましょう。",
      },
      {
        id: "founder",
        title: "創業者面談＆オファー",
        body: "創業者とお会いいただきます。フィットすれば、48時間以内に結果をお伝えします。",
      },
    ],
  },
  en: {
    eyebrow: "PROCESS",
    heading: ["How we hire"],
    steps: [
      {
        id: "application",
        title: "Application review",
        body: "Send us your CV and a short note about why you’d like to join UNCHAIN.",
      },
      {
        id: "intro",
        title: "Introductory call",
        body: "Spend 30 minutes with a team member getting to know each other.",
      },
      {
        id: "founder",
        title: "Founder interview and offer",
        body: "Meet one of our founders. If we’re a good match, we’ll be in touch within 48 hours.",
      },
    ],
  },
} as const;
