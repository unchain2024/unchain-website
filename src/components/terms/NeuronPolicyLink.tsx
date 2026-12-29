import { useLang } from "@/lib/language";

const labels = {
  ja: { terms: "Neuronの利用規約を読む", privacy: "Neuronのプライバシーポリシーを読む" },
  en: { terms: "Read the Neuron terms of service", privacy: "Read the Neuron privacy policy" },
};

export default function NeuronPolicyLink({ document }: { document: "terms" | "privacy" }) {
  const { lang, localePath } = useLang();
  return (
    <a
      className="inline-block py-2 text-[16px] leading-6 text-black underline underline-offset-4 hover:opacity-70"
      href={`https://www.the-neuron.com${localePath("/" + document)}`}
    >
      {labels[lang][document]} <span aria-hidden="true">↗</span>
    </a>
  );
}
