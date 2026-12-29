/**
 * All trust & security page copy, hardcoded per language.
 *
 * The Japanese strings are transcribed from the design files in `public/trust-security`.
 * The English strings are what the language toggle shows on `/en/trust-security` — the
 * layout is identical in both, only the words change.
 *
 * Nothing here is fetched, templated or baked into an image, so every string stays real,
 * selectable DOM text.
 *
 * Headings are arrays of lines. The designs break them at specific points and a heading is
 * short enough that the break is part of the composition, so each line is rendered as its
 * own block rather than left to reflow.
 *
 * One transcription note: the hero paragraph reads "人による コントロール" in the export,
 * with a stray space left over from a hard wrap in whatever the copy was pasted from — the
 * same artifact several about-page paragraphs carry. It is dropped here, which is why the
 * built line breaks a character later than the export's.
 */

export const hero = {
  ja: {
    heading: ["信頼は、", "機能ではなく", "設計思想。"],
    body: "組織の重要な文脈を扱うからこそ、セキュリティ、透明性、人によるコントロールを設計の中心に置きます。",
  },
  en: {
    heading: ["Trust starts", "with design."],
    body: "We design Neuron around security, transparency and human oversight because it handles sensitive information about how your organisation works.",
  },
} as const;

export const approach = {
  ja: {
    eyebrow: "OUR APPROACH",
    heading: ["安心してAIを使うための", "4つの基本原則。"],
    cards: [
      {
        id: "readonly",
        title: "アクセス権限の管理",
        body: "既存ツールの権限を尊重し、必要な情報だけを安全に参照します。",
      },
      {
        id: "encryption",
        title: "暗号化",
        body: "通信時・保存時のデータを暗号化し、組織の情報を保護します。",
      },
      {
        id: "notraining",
        title: "AIの学習には不使用",
        body: "お客様のデータをAIモデルの学習には使用しません。品質の評価・改善への利用は管理者が停止できます。",
      },
      {
        id: "human",
        title: "人が最終判断",
        body: "AIは判断を支援し、重要な意思決定の主導権は人に残します。",
      },
    ],
  },
  en: {
    eyebrow: "OUR APPROACH",
    heading: ["Four principles for", "responsible AI."],
    cards: [
      {
        id: "readonly",
        title: "Access controls",
        body: "We respect your existing access permissions and retrieve only the information needed.",
      },
      {
        id: "encryption",
        title: "Encryption",
        body: "Data is encrypted in transit and at rest, protecting your information.",
      },
      {
        id: "notraining",
        title: "No AI training",
        body: "We do not train AI models on customer data. Administrators can opt out of its use for quality checks and improvements.",
      },
      {
        id: "human",
        title: "People decide",
        body: "AI helps people assess their options. People make the final decision.",
      },
    ],
  },
} as const;

export const layers = {
  ja: {
    eyebrow: "SECURITY LAYERS",
    heading: ["データの入口から、", "意思決定の出口まで。"],
    /* `num` is drawn into the plate it labels, so it is part of the diagram's copy. */
    items: [
      { id: "tools", num: "01", title: "あなたのツール", body: "Slack・ドキュメント・タスク" },
      { id: "access", num: "02", title: "安全なアクセス", body: "連携先のアクセス権限" },
      { id: "neuron", num: "03", title: "Neuron", body: "暗号化されたコンテキスト層" },
      { id: "team", num: "04", title: "あなたのチーム", body: "人間の判断" },
    ],
  },
  en: {
    eyebrow: "SECURITY LAYERS",
    heading: ["How data informs", "decisions"],
    items: [
      { id: "tools", num: "01", title: "Your tools", body: "Slack · documents · tasks" },
      { id: "access", num: "02", title: "Secure access", body: "Access permissions" },
      { id: "neuron", num: "03", title: "Neuron", body: "The encrypted context layer" },
      { id: "team", num: "04", title: "Your team", body: "Human judgement" },
    ],
  },
} as const;

export const policies = {
  ja: {
    eyebrow: "POLICIES",
    heading: ["私たちの約束を、", "明文化しています。"],
    rows: [
      { id: "security", label: "情報セキュリティ基本方針", href: "/security-policy" },
      { id: "privacy", label: "プライバシーポリシー", href: "/privacy-policy" },
      { id: "terms", label: "利用規約", href: "/terms-of-use" },
    ],
  },
  en: {
    eyebrow: "POLICIES",
    heading: ["Our policies", "and terms"],
    rows: [
      { id: "security", label: "Information security policy", href: "/security-policy" },
      { id: "privacy", label: "Privacy policy", href: "/privacy-policy" },
      { id: "terms", label: "Terms of use", href: "/terms-of-use" },
    ],
  },
} as const;
