/**
 * All business-page copy, hardcoded per language.
 *
 * The Japanese strings are transcribed from the design files in `public/business`.
 * The English strings are what the language toggle shows on `/en/solutions` — the
 * layout is identical in both, only the words change.
 *
 * Nothing here is fetched, templated or baked into an image, so every string stays
 * real, selectable DOM text.
 *
 * Headings are arrays of lines. The designs break them at specific points and a
 * heading is short enough that the break is part of the composition, so each line
 * is rendered as its own block rather than left to reflow.
 */

export const hero = {
  ja: {
    heading: "事業紹介",
    body: "UNCHAINは、社内に散らばる知識をつなぎ、AIが業務の背景まで理解できるようにするソリューション「Neuron」を提供しています。",
    links: [
      { label: "Neuron", href: "#neuron" },
    ],
  },
  en: {
    heading: "Our solution",
    body: "We built Neuron to connect knowledge across your company so AI can understand the context behind your work.",
    links: [
      { label: "Neuron", href: "#neuron" },
    ],
  },
} as const;

export const neuron = {
  ja: {
    body: "Neuronは、社内の記録から、人・案件・業務・判断のつながりを読み取り、企業ごとの「業務オントロジー」を構築・更新するAIソリューションです。",
    cta: { label: "Neuronサイトへ", href: "https://www.the-neuron.com/ja" },
    photoAlt: "ノートPCに表示されたNEURONのダッシュボード",
    features: {
      eyebrow: "WHAT NEURON DOES",
      heading: ["あのとき、", "なぜそう決めたのか。"],
      body: "Neuronは、会議やチャットに散らばる議論を案件ごとにつなぎ、結論に至るまでの経緯を示します。",
      cards: [
        { id: "risk", title: "きっかけを知る", body: "何が問題になり、検討が始まったのか。" },
        { id: "memory", title: "選択肢をたどる", body: "どんな案を比べ、何を見送ったのか。" },
        { id: "context", title: "決め手をつかむ", body: "誰が、何を根拠に、その案を選んだのか。" },
        { id: "ask", title: "次の判断に生かす", body: "当時と今で、どの条件が変わったのか。" },
      ],
    },
    ontology: {
      eyebrow: "AI-DRIVEN ONTOLOGY",
      heading: ["言葉と言葉をつな", "ぎ、組織の文脈を理", "解する。"],
      body: "会話・ドキュメント・タスクから「誰が・何を・なぜ決定したのか」を読み解く、組織の意味の地図。情報を保存するだけでなく、関係性まで理解します。",
      cta: { label: "仕組みを詳しく見る", href: "https://www.the-neuron.com/ja#ontology" },
    },
  },
  en: {
    body: "Neuron uses AI to identify connections between people, projects, processes and decisions in your company’s records. It builds a map of these relationships, called a business ontology, and keeps it up to date.",
    cta: { label: "Visit the Neuron website", href: "https://www.the-neuron.com/en" },
    photoAlt: "The NEURON dashboard shown on a laptop",
    features: {
      eyebrow: "WHAT NEURON DOES",
      heading: ["Why did we make", "that decision?"],
      body: "Neuron brings together meeting notes and chat messages for each project so you can follow the discussion that led to a decision.",
      cards: [
        { id: "risk", title: "Find the starting point", body: "What problem prompted the discussion?" },
        { id: "memory", title: "Review the options", body: "Which alternatives did the team consider and rule out?" },
        { id: "context", title: "Identify the deciding factor", body: "Who made the choice, and what evidence informed it?" },
        { id: "ask", title: "Apply what you learned", body: "What has changed since then?" },
      ],
    },
    ontology: {
      eyebrow: "AI-DRIVEN ONTOLOGY",
      heading: ["How Neuron maps", "your organisation"],
      body: "Neuron connects conversations, documents and tasks to show who made a decision, what they decided and why.",
      cta: { label: "See how it works", href: "https://www.the-neuron.com/en#ontology" },
    },
  },
} as const;

/**
 * Every word inside the ontology figure. The export outlines these to paths in
 * English only; the Japanese set is the localised diagram Neuron published at
 * the-neuron.com/ja/ai-driven-ontology (that page is gone from the new Neuron site, so
 * the ontology CTA links to the `#ontology` section of its home page).
 *
 * Because the two sets have very different measures, the figure's pills size to
 * their content and are anchored on the centre the design drew them on rather than
 * on a fixed width — see `OntologyDiagram`.
 */
export const ontologyLabels = {
  ja: {
    sources: "データソース",
    platform: "AIネイティブ オントロジ",
    nodes: {
      pm: "プロジェクト管理ツール",
      workforce: "人材管理",
      docs: "ドキュメントストレージ",
      erp: "ERP",
      warehouse: "データウェアハウス",
      chat: "チャットツール",
      email: "メール",
      crm: "CRM",
      sheets: "スプレッドシート",
      decision: "決定",
      "open-item": "未解決項目",
      task: "タスク",
      risk: "リスク",
      person: "人物",
      lesson: "教訓",
      project: "プロジェクト",
      outcome: "成果",
    },
  },
  en: {
    sources: "DATA SOURCES",
    platform: "AI-NATIVE ONTOLOGY",
    nodes: {
      pm: "Project management tools",
      workforce: "Workforce management",
      docs: "Document storage",
      erp: "ERP",
      warehouse: "Data warehouse",
      chat: "Chat tools",
      email: "Email",
      crm: "CRM",
      sheets: "Spreadsheets",
      decision: "Decision",
      "open-item": "Open Item",
      task: "Task",
      risk: "Risk",
      person: "Person",
      lesson: "Lesson",
      project: "Project",
      outcome: "Outcome",
    },
  },
} as const;

/** ARCHIVED — only read by the unrendered AdvisorSection. */
export const advisor = {
  ja: {
    index: "02",
    heading: "AI Native Advisor",
    body: "提言で終わらない。戦略から実装、定着までチームの中で伴走します。",
    cta: { label: "仕組みを詳しく見る", href: "https://the-aiadviser.com/jp" },
    photoAlt: "打ち合わせをする2人のビジネスパーソン",
    steps: [
      { n: "01", title: "発見する", body: "AI課題の棚卸しと優先順位づけ" },
      { n: "02", title: "プロトタイプ", body: "1週間で試せる動くプロトタイプ" },
      { n: "03", title: "変革する", body: "意思決定・知識・働き方の再設計" },
      { n: "04", title: "可能にする", body: "チームが自走する運用とトレーニング" },
    ],
    audience: {
      eyebrow: "WHO IT'S FOR",
      heading: ["こんな課題をお", "持ちの企業へ"],
      items: [
        { id: "target", body: "全社的にAIを推進したいが、着手点が定まっていない" },
        { id: "experiment", body: "PoCは実施したものの、現場の定着まで進んでいない" },
        { id: "sparkle", body: "現場の知見や熟練技術をAIで次世代へ継承したい" },
      ],
    },
  },
  en: {
    index: "02",
    heading: "AI Native Advisor",
    body: "We do not stop at recommendations. We work inside your team from strategy through implementation to adoption.",
    cta: { label: "See how it works", href: "https://the-aiadviser.com/en" },
    photoAlt: "Two business people in a meeting",
    steps: [
      { n: "01", title: "Discover", body: "Take stock of AI opportunities and prioritise them" },
      { n: "02", title: "Prototype", body: "A working prototype you can try within a week" },
      { n: "03", title: "Transform", body: "Redesign decisions, knowledge and ways of working" },
      { n: "04", title: "Enable", body: "Operations and training so the team runs on its own" },
    ],
    audience: {
      eyebrow: "WHO IT'S FOR",
      heading: ["Built for teams", "facing this"],
      items: [
        { id: "target", body: "You want to drive AI company-wide but cannot settle on where to start" },
        { id: "experiment", body: "You ran a PoC, but it never reached adoption on the ground" },
        { id: "sparkle", body: "You want AI to pass field knowledge and craft on to the next generation" },
      ],
    },
  },
} as const;
