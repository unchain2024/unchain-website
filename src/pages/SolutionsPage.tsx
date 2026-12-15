import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import BusinessHero from "@/components/business/BusinessHero";
import NeuronSection from "@/components/business/NeuronSection";
import CtaSection from "@/components/home/CtaSection";
import SiteFooter from "@/components/home/SiteFooter";

/**
 * Business page — built one-to-one from the design exports in `public/business`,
 * in the order they run down the page:
 *   Information banner (in Navigation) -> Frame 2147226132 (hero) -> Section
 *   -> CTA Banner -> Footer
 *
 * Two sections are archived — the components and their copy are kept but no longer
 * rendered: Section-1 (AI Native Advisor, `AdvisorSection`), and `PulseSection`, which
 * had taken its "02" slot until Pulse was merged into Neuron.
 *
 * The CTA banner and footer exports are byte-for-byte the same artwork as the home
 * page's, so those two components are reused rather than rebuilt.
 */
const SolutionsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO type="website" />
      <Navigation />
      <BusinessHero />
      <NeuronSection />
      <CtaSection />
      <SiteFooter />
    </div>
  );
};

export default SolutionsPage;
