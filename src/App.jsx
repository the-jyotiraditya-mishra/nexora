import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import StatsSection from "./components/StatsSection";
import CaseStudies from "./components/CaseStudies";
import WorkflowBuilder from "./components/WorkflowBuilder";
import PerformanceDashboard from "./components/PerformanceDashboard";
import LongTermSection from "./components/LongTermSection";
import ProcessTabs from "./components/ProcessTabs";
import Integrations from "./components/Integrations";
import BentoAccordion from "./components/BentoAccordion";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Articles from "./components/Articles";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import useReveal from "./hooks/useReveal";

export default function App() {
  useReveal();

  return (
    <>
      <Header />

      <main id="main-content">
        <Hero />
        <Services />
        <StatsSection />
        <CaseStudies />
        <WorkflowBuilder />
        <PerformanceDashboard />
        <LongTermSection />
        <ProcessTabs />
        <Integrations />
        <BentoAccordion />
        <Pricing />
        <Testimonials />
        <Articles />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </>
  );
}