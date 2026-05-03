import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { SocialProof } from "./components/SocialProof";
import { HowItWorks } from "./components/HowItWorks";
import { AboutUs } from "./components/AboutUs";
import { ExampleEarnings } from "./components/ExampleEarnings";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { HowYouScale } from "./components/HowYouScale";
import { WhoThisIsFor } from "./components/WhoThisIsFor";
import { Testimonials } from "./components/Testimonials";
import { Faq } from "./components/Faq";
import { CtaBanner } from "./components/CtaBanner";
import { SiteFooter } from "./components/SiteFooter";

export default function Home() {
  return (
    <main className="flex flex-col">
      <Nav />
      <Hero />
      <SocialProof />
      <HowItWorks />
      <AboutUs />
      <ExampleEarnings />
      <WhyChooseUs />
      <HowYouScale />
      <WhoThisIsFor />
      <Testimonials />
      <Faq />
      <CtaBanner />
      <SiteFooter />
    </main>
  );
}
