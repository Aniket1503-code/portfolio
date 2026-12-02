import { MotionConfig } from "framer-motion";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Expertise from "@/components/Expertise";
import Processes from "@/components/Processes";
import Architecture from "@/components/Architecture";
import Experience from "@/components/Experience";
import Delivery from "@/components/Delivery";
import Toolkit from "@/components/Toolkit";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Expertise />
        <Processes />
        <Architecture />
        <Experience />
        <Delivery />
        <Toolkit />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
