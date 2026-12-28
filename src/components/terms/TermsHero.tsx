import { motion } from "framer-motion";
import { useLang } from "@/lib/language";
import NeuronPolicyLink from "./NeuronPolicyLink";
import { hero } from "./content";
import { GradientCorner } from "./art/HeroArt";

/**
 * Hero — `public/termofuse/Frame 2147226133.svg` (1440x660).
 *
 * The same shape as the about and news heroes: an 80px gutter, no eyebrow, a 72px
 * heading, and the export's own gradient art anchored right. Here that art runs past the
 * frame's right edge (to x=1661.37), so the frame — not the section — carries the
 * `overflow-hidden` that crops it exactly where the export does.
 *
 * Being the page's first section this reserves the height of the header: the export is
 * drawn below the 68px navigation rather than under it.
 */
const TermsHero = ({ securityPolicy }: { securityPolicy: boolean }) => {
  const { lang } = useLang();
  const ja = lang === "ja";
  const heading = securityPolicy ? hero[lang].heading : [ja ? "利用規約" : "Terms of use"];

  return (
    <section
      data-nav-theme="light"
      data-probe="s-hero"
      className="w-full bg-white pt-nav"
    >
      <div className="relative mx-auto w-full max-w-[1440px] overflow-hidden lg:min-h-[660px]">
        <GradientCorner className="pointer-events-none absolute right-[-221.37px] top-[70.294px] hidden h-[589.084px] w-[589.07px] select-none lg:block" />

        {/* Above the fold, so this reveals on mount rather than on scroll. */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative px-6 pb-12 pt-12 sm:px-10 sm:py-16 lg:px-[clamp(40px,5.5556vw,80px)] lg:py-0 lg:pt-[79px]"
        >
          {/* Tracked in like the other 72px headings: the export's Japanese font sets
              katakana tighter than Noto Sans JP does, so the natural measure runs wide of
              the design's 402.2px first line. */}
          <h1
            data-probe="hero-heading"
            className="text-[40px] font-bold leading-[44px] tracking-[-0.039em] text-black lg:text-[clamp(48px,5vw,72px)] lg:leading-[1.1111111]"
          >
            {heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          {securityPolicy ? (
            <p data-probe="hero-date" className="mt-8 text-[16px] leading-[22px] text-hd-eyebrow-ink lg:mt-[38.5px]">
              {hero[lang].date}
            </p>
          ) : (
            <div className="mt-8 max-w-[540px] space-y-7 text-base leading-7 text-hd-body-ink lg:max-w-[48%]">
              <div>
                <p>{ja
                  ? "UNCHAIN株式会社が提供するNeuronの利用条件は、製品サイトに掲載しています。アカウントの管理、会議の録音・文字起こし、データの取扱い、解約に関する規定など、最新の全文をご確認ください。"
                  : "The Neuron terms of service cover account responsibilities, meeting recordings and transcripts, data use and cancellation. Read the full, current terms on the Neuron website."}</p>
                <NeuronPolicyLink document="terms" />
              </div>
              <div>
                <p>{ja
                  ? "Neuronで取得する情報の種類、利用目的、保存期間については、製品のプライバシーポリシーをご覧ください。"
                  : "For details on what Neuron collects, how it uses the information and how long it keeps it, see the product privacy policy."}</p>
                <NeuronPolicyLink document="privacy" />
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default TermsHero;
