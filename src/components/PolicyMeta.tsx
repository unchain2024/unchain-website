import SEO from "./SEO";
import { useLang } from "@/lib/language";
import { SITE_URL } from "@/lib/articleLinks";

const pages = {
  "/privacy-policy": {
    ja: ["プライバシーポリシー", "UNCHAIN株式会社の個人情報の利用目的、管理方法、開示等の請求窓口をご案内します。"],
    en: ["Privacy policy", "How UNCHAIN collects, uses and protects personal information, and how to contact us about your data."],
  },
  "/terms-of-use": {
    ja: ["利用規約", "Neuronの利用条件や、お客様のデータの取扱いに関する公式文書をご案内します。"],
    en: ["Terms of use", "Read the current Neuron terms of service and privacy policy."],
  },
  "/trust-security": {
    ja: ["信頼・セキュリティ", "Neuronのアクセス管理、データの暗号化、AIモデルの学習に関する方針をご紹介します。"],
    en: ["Trust and security", "How Neuron manages access, protects data and handles customer information when using AI."],
  },
  "/security-policy": {
    ja: ["情報セキュリティ基本方針", "UNCHAIN株式会社の情報セキュリティ基本方針と脆弱性報告の窓口をご案内します。"],
    en: ["Information security policy", "UNCHAIN’s information security policy and how to report a vulnerability."],
  },
};

export default function PolicyMeta({ path }: { path: keyof typeof pages }) {
  const { lang } = useLang();
  const [title, description] = pages[path][lang];
  const alternates = { ja: SITE_URL + path, en: SITE_URL + "/en" + path };
  return <SEO title={title + " | UNCHAIN"} description={description} canonical={alternates[lang]} alternates={alternates} />;
}
