import PolicyMeta from "@/components/PolicyMeta";
import Navigation from "@/components/Navigation";
import TermsHero from "@/components/terms/TermsHero";
import TermsBody from "@/components/terms/TermsBody";
import SiteFooter from "@/components/home/SiteFooter";

const TermsOfUsePage = ({ securityPolicy = false }: { securityPolicy?: boolean }) => (
  <div className="min-h-screen bg-background">
    <PolicyMeta path={securityPolicy ? "/security-policy" : "/terms-of-use"} />
    <Navigation />
    <TermsHero securityPolicy={securityPolicy} />
    {securityPolicy && <TermsBody />}
    <SiteFooter />
  </div>
);

export default TermsOfUsePage;
