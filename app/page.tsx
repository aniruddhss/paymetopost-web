import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { AboutUs } from "./components/AboutUs";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { Testimonials } from "./components/Testimonials";
import { CtaBanner } from "./components/CtaBanner";
import { SiteFooter } from "./components/SiteFooter";

export default function Home() {
  return (
    <main className="flex flex-col">
      <Nav />
      <Hero />
      <HowItWorks />
      <AboutUs />
      <WhyChooseUs />
      <Testimonials />
      <CtaBanner />
      <SiteFooter />
    </main>
  );
}
