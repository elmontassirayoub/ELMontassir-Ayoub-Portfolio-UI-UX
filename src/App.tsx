import React, { useEffect } from "react";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Portfolio } from "./components/Portfolio";
import { Process } from "./components/Process";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Navigation } from "./components/Navigation";
import { Stars } from "./components/Stars";
import { FloatingShapes } from "./components/FloatingShapes";
import { ParticleField } from "./components/ParticleField";
import { CursorGlow } from "./components/CursorGlow";

export default function App() {
  useEffect(() => {
    // Set document title
    document.title = "Ayoub El Montassir Portfolio";

    // Set meta tags
    const metaDescription = document.querySelector(
      'meta[name="description"]',
    );
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Ayoub El Montassir Portfolio - Senior UI/UX Designer with 5+ years of experience creating beautiful, functional digital products.",
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content =
        "Ayoub El Montassir Portfolio - Senior UI/UX Designer with 5+ years of experience creating beautiful, functional digital products.";
      document.head.appendChild(meta);
    }

    // Set og:title
    const ogTitle = document.querySelector(
      'meta[property="og:title"]',
    );
    if (ogTitle) {
      ogTitle.setAttribute(
        "content",
        "Ayoub El Montassir Portfolio",
      );
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      meta.content = "Ayoub El Montassir Portfolio";
      document.head.appendChild(meta);
    }

    // Set og:description
    const ogDescription = document.querySelector(
      'meta[property="og:description"]',
    );
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        "Senior UI/UX Designer specializing in web & mobile applications, branding, and web development.",
      );
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:description");
      meta.content =
        "Senior UI/UX Designer specializing in web & mobile applications, branding, and web development.";
      document.head.appendChild(meta);
    }

    // Set twitter:title
    const twitterTitle = document.querySelector(
      'meta[name="twitter:title"]',
    );
    if (twitterTitle) {
      twitterTitle.setAttribute(
        "content",
        "Ayoub El Montassir Portfolio",
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "twitter:title";
      meta.content = "Ayoub El Montassir Portfolio";
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <div
      className="min-h-screen bg-[#3E160C] text-white relative overflow-hidden"
      style={{ transform: "translate3d(0,0,0)" }}
    >
      <Stars />
      <FloatingShapes />
      <ParticleField />
      <CursorGlow />
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Process />
      <Testimonials />
      <Contact />
    </div>
  );
}