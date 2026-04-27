import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { LogoMarquee } from "./components/LogoMarquee";
import { MarketingTools } from "./components/MarketingTools";
import { SmartPlatform } from "./components/SmartPlatform";
import { Testimonials } from "./components/Testimonials";
import { CtaFooter } from "./components/CtaFooter";

export default function Home() {
  return (
    <main className="flex flex-col">
      <Nav />
      <Hero />
      <LogoMarquee />
      <MarketingTools />
      <SmartPlatform />
      <Testimonials />
      <CtaFooter />
    </main>
  );
}
