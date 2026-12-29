/**
 * All about-page copy, hardcoded per language.
 *
 * The Japanese strings are transcribed from the design files in `public/about`. The
 * English strings are what the language toggle shows on `/en/about` — the layout is
 * identical in both, only the words change.
 *
 * Nothing here is fetched, templated or baked into an image, so every string stays real,
 * selectable DOM text.
 *
 * Headings are arrays of lines: the designs break them at specific points and a heading
 * is short enough that the break is part of the composition, so each line is rendered as
 * its own block rather than left to reflow.
 *
 * One deliberate difference from the exports: several Japanese paragraphs in the design
 * contain a stray space mid-sentence ("本来向 き合う", "組織と産 業", "信じ ています")
 * left behind by a hard wrap in whatever the copy was pasted from. Those are dropped
 * here — the paragraphs wrap on their own at any width, and keeping the spaces would put
 * a visible gap in the middle of a word.
 */

export const mission = {
  ja: {
    eyebrow: "MISSION",
    heading: ["UNCHAIN THE", "WORLD"],
    lead: "人の可能性を、組織の可能性を解き放ち、それぞれのMISSIONをUNCHAINする。",
    body: "企業のあらゆる知識をつなぎ、AIが理解できる形へ。そのために、UNCHAINは企業ごとの業務オントロジーを構築します。",
  },
  en: {
    eyebrow: "MISSION",
    heading: ["UNCHAIN THE", "WORLD"],
    lead: "Our mission is to help people and organisations reach their full potential.",
    body: "We connect knowledge across a company so AI can understand it. To do that, we build a business ontology for each company, mapping how its people, processes and decisions relate to one another.",
  },
} as const;

export const vision = {
  ja: {
    eyebrow: "VISION",
    heading: ["日本のすべての企業で、", "データがつながり、", "誰もが使えるように。"],
    body: [
      "部署やシステムの壁を越えて、社内に散らばるデータがつながる。",
      "誰もが自分の言葉でAIに問いかけ、必要な情報を日々の仕事に生かせる。そんな働き方を、日本中の企業で当たり前にします。",
    ],
  },
  en: {
    eyebrow: "VISION",
    heading: ["Connected data", "everyone can use."],
    body: [
      "We envision a future where every company in Japan can connect data across departments and systems.",
      "Anyone can ask AI a question in their own words and put the answer to work.",
    ],
  },
} as const;

export const principles = {
  ja: {
    eyebrow: "OUR PRINCIPLES",
    heading: ["私たちが", "大切にする、", "3つの原則。"],
    items: [
      {
        n: "01",
        title: "ミッション・ファースト",
        body: "迷ったときは、人と組織の可能性をどれだけ広げられるかで決めます。",
      },
      {
        n: "02",
        title: "徹底的な明確さ",
        body: "同じ言葉でも、現場が違えば意味は変わります。相手の言葉に耳を傾け、認識をそろえます。",
      },
      {
        n: "03",
        title: "長く残るものをつくる",
        body: "今日の判断の理由まで残し、次に挑む人がその経験を生かせるようにします。",
      },
    ],
  },
  en: {
    eyebrow: "OUR PRINCIPLES",
    heading: ["Three principles", "guide our work."],
    items: [
      {
        n: "01",
        title: "Mission first",
        body: "When the choice is difficult, we ask which option will help people and organisations achieve more.",
      },
      {
        n: "02",
        title: "Clarity in communication",
        body: "The same word can mean different things to different teams. We listen carefully and check that we understand each other.",
      },
      {
        n: "03",
        title: "Build what lasts",
        body: "We record why we make decisions so the next person facing a similar challenge can learn from our experience.",
      },
    ],
  },
} as const;

export const leadership = {
  ja: {
    eyebrow: "LEADERSHIP",
    advisorLabel: "ADVISORS",
    heading: ["異なる強みを、", "ひとつの使命へ。"],
    open: "プロフィールを見る",
    close: "表に戻す",
    leaders: [
      {
        id: "ebina",
        name: "蛯名 瑠偉",
        role: "代表取締役社長 CEO",
        alt: "蛯名 瑠偉",
        bio: "中学卒業後すぐにIT業界へスカウトされ、10代からエンジニアとしてのキャリアを歩む。大規模データプラットフォームをゼロから設計・構築し、NTT西日本の全国規模データパイプラインや、政府記録のデジタル化を担うB2Bプラットフォームの開発を主導してきた。現在は機械学習・LLM領域の研究開発に軸足を置き、その知見をプロダクトに還元している。",
      },
      {
        id: "harada",
        name: "原田 大蔵",
        role: "取締役副社長 COO",
        alt: "原田 大蔵",
        bio: "15歳でアウトドア用品会社を共同設立し、4年間で販売網を400店舗以上へと拡大させた。並行して大手企業CMの作曲・プロデュースも手掛け、ブランドをつくる側とそれを届ける側の両方を経験。Fortune 500企業が主催するビジネスピッチコンテストでは複数回の優勝を果たしている。金融・コンサルティングの現場を野村證券およびProtivitiで経験し、現在に至る。",
      },
      {
        id: "kumar",
        name: "ウジュワル・クマール",
        role: "AIリード",
        alt: "ウジュワル・クマール",
        bio: "NethermindのJapan Lead of Applied AI & Engineeringとして、SMBC日興証券向けのAIシステム開発を率いる。ルネサス エレクトロニクスではAIスペシャリストとして、全世界22,000人の従業員を対象とするエンタープライズAI変革を推進。東京大学 松尾研究室のAI研究者でもある。",
      },
    ],
    advisors: [
      {
        id: "saito",
        name: "斉藤 利治",
        role: "技術顧問",
        alt: "斉藤 利治",
        bio: "高校生時代にナムコ「パックマン」の開発に携わり、その後もセガ「ドリームキャスト」をはじめ、日本のゲーム産業を代表するプロダクトの開発に従事。KDDIテクノロジー株式会社では代表取締役社長を務め、現在は株式会社アスコンの取締役CTOを務めている。",
      },
      {
        id: "yamamoto",
        name: "山本 健一",
        role: "上席顧問",
        alt: "山本 健一",
        bio: "ソニー株式会社と日本電産株式会社で31年間、B2Bの海外営業を担当。米国、ブラジル、メキシコ、韓国、オランダに通算15年間駐在し、ソニー韓国カンパニープレジデント、日本電産ヨーロッパ社長を歴任。帰国後は株式会社ボルテックスで、投資用不動産を活用した財務コンサルティングを通じて企業の経営課題の解決を支援。",
      },
    ],
  },
  en: {
    eyebrow: "LEADERSHIP",
    advisorLabel: "ADVISORS",
    heading: ["Different strengths,", "one mission."],
    open: "View profile",
    close: "Show front",
    leaders: [
      {
        id: "ebina",
        name: "Lui Ebina",
        role: "CEO & Co-Founder",
        alt: "Lui Ebina",
        bio: "Lui began working as a software engineer after finishing junior high school. He led the development of nationwide data pipelines for NTT West and a B2B platform for digitising government records. Today, he turns research in machine learning and large language models into products.",
      },
      {
        id: "harada",
        name: "Taizo Harada",
        role: "Co-Founder & COO",
        alt: "Taizo Harada",
        bio: "Taizo co-founded an outdoor equipment company at 15 and expanded distribution to more than 400 stores in four years. He also composed and produced music for major advertising campaigns and won several pitch competitions hosted by Fortune 500 companies. Before UNCHAIN, he gained experience in finance at Nomura Securities and consulting at Protiviti.",
      },
      {
        id: "kumar",
        name: "Ujwal Kumar",
        role: "AI Lead",
        alt: "Ujwal Kumar",
        bio: "Ujwal leads applied AI and engineering in Japan at Nethermind, where he oversees AI development for SMBC Nikko Securities. At Renesas Electronics, he works on AI adoption across a global workforce of 22,000. He also conducts AI research at the University of Tokyo’s Matsuo Lab.",
      },
    ],
    advisors: [
      {
        id: "saito",
        name: "Toshiharu Saito",
        role: "Technical Advisor",
        alt: "Toshiharu Saito",
        bio: "Toshiharu worked on Namco’s Pac-Man while still in high school and later helped develop Sega’s Dreamcast. He served as President and Representative Director of KDDI Technology and is now a director and CTO at Ascon.",
      },
      {
        id: "yamamoto",
        name: "Kenichi Yamamoto",
        role: "Senior Advisor",
        alt: "Kenichi Yamamoto",
        bio: "Kenichi spent 31 years in international B2B sales at Sony and Nidec, including 15 years across the US, Brazil, Mexico, South Korea and the Netherlands. He served as president of Sony Korea and Nidec Europe. After returning to Japan, he advised companies at Vortex on how real estate investments could help address their financial and business challenges.",
      },
    ],
  },
} as const;

export const dei = {
  ja: {
    eyebrow: "DIVERSITY, EQUITY & INCLUSION",
    heading: "一人ひとりの違いを、組織の力へ。",
    items: [
      {
        id: "diversity",
        title: "ダイバーシティ",
        body: "多様な背景、経験、視点を持つ人が集い、それぞれの強みを発揮できる組織を目指します。",
      },
      {
        id: "equity",
        title: "エクイティ",
        body: "一人ひとりが能力を発揮するために必要な機会と支援へ、公平にアクセスできる環境を整えます。",
      },
      {
        id: "inclusion",
        title: "インクルージョン",
        body: "誰もが尊重され、安心して意見を伝え、意思決定に参加できる文化を育てます。",
      },
    ],
  },
  en: {
    eyebrow: "DIVERSITY, EQUITY & INCLUSION",
    heading: "Our differences make us stronger.",
    items: [
      {
        id: "diversity",
        title: "Diversity",
        body: "We bring together people with different backgrounds, experiences and perspectives so everyone can contribute their strengths.",
      },
      {
        id: "equity",
        title: "Equity",
        body: "We give people fair access to the opportunities and support they need to do their best work.",
      },
      {
        id: "inclusion",
        title: "Inclusion",
        body: "We want everyone to feel respected, speak freely and have a voice in decisions.",
      },
    ],
  },
} as const;

/** Company facts. A value that is an array is drawn on its own line per entry. */
export const company = {
  ja: {
    eyebrow: "COMPANY",
    heading: "会社情報",
    rows: [
      { label: "企業名", value: "UNCHAIN株式会社" },
      { label: "代表取締役", value: "蛯名 瑠偉" },
      { label: "設立", value: "2025年7月" },
      { label: "資本金", value: "200万円" },
      { label: "従業員数", value: "10名（業務委託を含む）" },
      { label: "所在地", value: "東京都中央区日本橋蛎殻町1丁目5-1オイスタービル2階" },
      { label: "主要取引銀行", value: ["ドコモSMTBネット銀行", "みずほ銀行"] },
      { label: "顧問弁護士", value: "AZX総合法律事務所" },
    ],
  },
  en: {
    eyebrow: "COMPANY",
    heading: "Company information",
    rows: [
      { label: "Company name", value: "UNCHAIN Inc." },
      { label: "Representative director", value: "Lui Ebina" },
      { label: "Founded", value: "July 2025" },
      { label: "Capital", value: "¥2,000,000" },
      { label: "Employees", value: "10 (including contractors)" },
      { label: "Address", value: "Oyster Building 2F, 1-5-1 Nihonbashi Kakigaracho, Chuo-ku, Tokyo" },
      { label: "Banks", value: ["SBI Sumishin Net Bank", "Mizuho Bank"] },
      { label: "Legal counsel", value: "AZX Law Offices" },
    ],
  },
} as const;

export const japan = {
  ja: {
    heading: ["すべては、", "日本から。"],
    body: "私たちは、組織と人の可能性をAIで解き放つAIカンパニーです。日本から、産業そのものをAIネイティブへと変えていきます。",
  },
  en: {
    heading: ["It starts", "in Japan."],
    body: "We build AI to help people and organisations reach their full potential. Starting in Japan, we’re helping industries rethink how they work with AI.",
  },
} as const;
