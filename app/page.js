import SiteProvider from "@/components/SiteProvider";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import TechBand from "@/components/TechBand";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Assistant from "@/components/Assistant";

export default function Home() {
  return (
    <SiteProvider>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <TechBand />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      <Assistant />
      <Motion />
    </SiteProvider>
  );
}
