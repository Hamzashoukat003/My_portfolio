import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Expertise from "@/components/Expertise";
import Skills from "@/components/Skills";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Order follows the reference: Hero → About → Experience → Projects → Expertise */}
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Expertise />
        <Skills />
        {/* Process removed from homepage (not in reference). Testimonials hidden until real ones exist. */}
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
