"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingAvatar from "@/components/FloatingAvatar";

export default function Home() {
  return (
    <main className="main">
      {/* Background Effects */}
      <div className="grid-bg" />
      <div className="scanline" />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Main Sections */}
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
      
      {/* Floating Avatar */}
      <FloatingAvatar />
    </main>
  );
}
