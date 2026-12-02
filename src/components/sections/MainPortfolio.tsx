import React, { useState, useEffect } from "react";
import TopRow from "./TopRow";
import FormationBlock from "./FormationBlock";
import ProjectWorkbench from "./ProjectWorkbench";
import ApplicationsStrip from "./ApplicationsStrip";
import MethodsStrip from "./MethodsStrip";
import StackStrip from "./StackStrip";
import Footer from "./Footer";
import ContactModal from "./ContactModal";
import PrivacyModal from "./PrivacyModal";

interface MainPortfolioProps {
  initialLang?: "pt" | "en";
}

export default function MainPortfolio({ initialLang = "pt" }: MainPortfolioProps) {
  const [lang, setLangState] = useState<"pt" | "en">(initialLang);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [marqueesPaused, setMarqueesPaused] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("vsmp_marquee_paused");
      setMarqueesPaused(saved === null ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : saved === "true");
    } catch {
      setMarqueesPaused(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
  }, []);

  const toggleMarquees = () => {
    const next = !marqueesPaused;
    setMarqueesPaused(next);
    try { localStorage.setItem("vsmp_marquee_paused", String(next)); } catch { /* storage unavailable */ }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang")?.toLowerCase();
      const hashLang = window.location.hash.toLowerCase().replace("#", "");

      if (urlLang === "en" || (urlLang !== "pt" && hashLang === "en")) {
        setLangState("en");
      } else if (urlLang === "pt" || hashLang === "pt") {
        setLangState("pt");
      }
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === "en"
      ? "Vanessa Schemes Martins Pinto : Statistics & Quantitative Modeling"
      : "Vanessa Schemes Martins Pinto : Estatística e Experimentação";
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute("content", lang === "en"
      ? "Portfolio of Vanessa Schemes Martins Pinto, featuring case studies in statistical experimentation, causal inference, discrete choice modeling, and text analytics."
      : "Portfólio de Vanessa Schemes Martins Pinto, com casos de estudo em experimentação estatística, inferência causal, análise quantitativa, PLN e automação.");
  }, [lang]);

  const handleSetLang = (newLang: "pt" | "en") => {
    setLangState(newLang);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", newLang);
      window.history.replaceState({}, "", url.toString());
      try {
        localStorage.setItem("vsmp_lang", newLang);
      } catch (e) {
        // fail silently
      }
    }
  };

  return (
    <>
      <TopRow lang={lang} setLang={handleSetLang} onContactClick={() => setIsContactOpen(true)} />
      <FormationBlock lang={lang} />
      
      {/* Unified Project Workbench (Option B) */}
      <ProjectWorkbench lang={lang} />
      
      {/* Tri-band Knowledge Marquees (Aplicações, Métodos, Stacks) */}
      <div className={marqueesPaused ? "marquees-paused" : ""}>
        <div className="px-6 md:px-8 flex justify-end">
          <button type="button" onClick={toggleMarquees} aria-pressed={marqueesPaused} className="text-xs text-wine border border-wine/40 rounded-lg px-3 py-1 hover:bg-frost">
            {marqueesPaused ? (lang === "pt" ? "Retomar movimento" : "Resume scrolling") : (lang === "pt" ? "Pausar movimento" : "Pause scrolling")}
          </button>
        </div>
        <ApplicationsStrip lang={lang} />
        <MethodsStrip lang={lang} />
        <StackStrip lang={lang} />
      </div>
      <Footer 
        lang={lang} 
        onContactClick={() => setIsContactOpen(true)} 
        onPrivacyClick={() => setIsPrivacyOpen(true)} 
      />

      {/* Elegant Contact Modal */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} lang={lang} />

      {/* GDPR / LGPD Privacy Policy Modal */}
      <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} lang={lang} />
    </>
  );
}
