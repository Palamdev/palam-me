"use client";

import { useState, useEffect } from "react";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";
import type { Project } from "@/lib/projects";
import type { Locale } from "@/lib/i18n";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [dark, setDark] = useState(false);
  const [locale, setLocale] = useState<Locale>("fr");

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then(setProjects);

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(prefersDark);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <>
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
      {loaded && (
        <>
          <CustomCursor />
          <div className="noise-overlay" />
          <Navigation dark={dark} onToggleDark={() => setDark(!dark)} locale={locale} onToggleLocale={() => setLocale(locale === "fr" ? "en" : "fr")} />
          <Hero locale={locale} />
          <About locale={locale} />
          <Projects projects={projects} locale={locale} />
          <Timeline locale={locale} />
          <Contact locale={locale} />
        </>
      )}
    </>
  );
}
