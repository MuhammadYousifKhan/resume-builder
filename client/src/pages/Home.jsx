import Banner from "../components/home/Banner";
import Hero from "../components/home/Hero";
import TemplatesSection from "../components/home/TemplatesSection";
import Features from "../components/home/Features";
import Testimonials from "../components/home/Testimonials";
import CallToAction from "../components/home/CallToAction";
import Footer from "../components/home/Footer";
import ScrollReveal from "../components/ScrollReveal";

const Home = () => {
  return (
    <div className="bg-slate-50 min-h-screen selection:bg-indigo-100 selection:text-indigo-900">
      <Banner />
      <ScrollReveal delay={40}>
        <Hero />
      </ScrollReveal>
      <ScrollReveal delay={80}>
        <Features />
      </ScrollReveal>
      <ScrollReveal delay={120}>
        <Testimonials />
      </ScrollReveal>
      <ScrollReveal delay={140}>
        <TemplatesSection />
      </ScrollReveal>
      <ScrollReveal delay={160}>
        <CallToAction />
      </ScrollReveal>
      <ScrollReveal delay={90} y={16}>
        <Footer />
      </ScrollReveal>
    </div>
  );
};

export default Home;
