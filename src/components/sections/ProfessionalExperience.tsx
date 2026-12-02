import React from "react";
import ChoiceDemonstration from "./ChoiceDemonstration";
import AmceLab from "./AmceLab";
import { ConceptDemonstration } from "./StudyDemonstrations";

type Language = "pt" | "en";

export const professionalStudies = [
  {
    id: "product-choice",
    pt: {
      title: "Escolha e concorrência de produtos",
      summary: "Investigação quantitativa para compreender como a introdução de uma alternativa pode alterar a escolha entre produtos concorrentes.",
      challenge: "Avaliar potenciais padrões de substituição e distinguir concorrência entre alternativas de uma simples semelhança entre produtos.",
      role: "Responsável pela análise de dados, com participação na formulação da pesquisa e no questionário, e coautoria do relatório.",
      approach: "Comparação de cenários com e sem uma alternativa, através de exercícios de escolha. A análise considerou coeficientes marginais de escolha, proporções simuladas e diferenças entre perfis e motivações dos consumidores.",
      deliverable: "Relatório com comparação de cenários e interpretação dos padrões de preferência para apoiar a avaliação de posicionamento do produto.",
      limit: "As escolhas dos cenários são simuladas e não representam vendas observadas."
    },
    en: {
      title: "Product choice and competition",
      summary: "Quantitative research into how introducing an alternative may change choices among competing products.",
      challenge: "Assess potential substitution patterns and distinguish competition between alternatives from product similarity alone.",
      role: "Responsible for data analysis, with a contribution to the research design and questionnaire, and co-authorship of the report.",
      approach: "Comparison of scenarios with and without an alternative through choice exercises. The analysis considered marginal choice coefficients, simulated proportions, and differences in consumer profiles and motivations.",
      deliverable: "A report comparing scenarios and interpreting preference patterns to support product positioning assessment.",
      limit: "Scenario choices are simulated and do not represent observed sales."
    }
  },
  {
    id: "concept-evaluation",
    pt: {
      title: "Aceitação e personalização de produto",
      summary: "Investigação de consumidores para avaliar o interesse num conceito e explorar necessidades, preferências e personalização.",
      challenge: "Compreender a aceitação do conceito e as características do público relevante antes de uma eventual decisão de lançamento.",
      role: "Responsável pela análise de dados; elaboração do guião e questionário e coautoria do relatório em conjunto com a equipa.",
      approach: "Questionário quantitativo em painel online, com perguntas abertas e filtros de elegibilidade. A análise relacionou perfis, utilização pretendida, preferências e disposição declarada a pagar, distinguindo as respostas completas do percurso de filtragem.",
      deliverable: "Relatório com síntese de preferências, perfis e oportunidades de personalização para apoiar a avaliação do conceito e da sua comunicação.",
      limit: "As respostas descrevem preferências declaradas; não demonstram resultados de lançamento."
    },
    en: {
      title: "Product acceptance and personalisation",
      summary: "Consumer research to assess interest in a concept and explore needs, preferences and personalisation.",
      challenge: "Understand acceptance of the concept and the relevant audience before a potential launch decision.",
      role: "Responsible for data analysis; contributed to the research guide and questionnaire and co-authored the report with the team.",
      approach: "A quantitative online panel questionnaire with open-ended questions and eligibility filters. The analysis related profiles, intended use, preferences and stated willingness to pay, distinguishing completed responses from the screening process.",
      deliverable: "A report summarising preferences, audience profiles and personalisation opportunities to support concept and communications assessment.",
      limit: "The responses describe stated preferences; they do not demonstrate launch outcomes."
    }
  }
];

export default function ProfessionalExperience({ lang, selectedId }: { lang: Language; selectedId: string }) {
  const item = professionalStudies.find((study) => study.id === selectedId) || professionalStudies[0];
  const content = item[lang];
  return (
    <section aria-labelledby="experience-title" className="font-sans py-1">
      <div className="flex items-center justify-center gap-4 mb-4">
        <div className="h-px bg-gradient-to-r from-transparent to-border-soft flex-1" />
        <h2 id="experience-title" className="font-serif text-base md:text-lg font-bold text-wine tracking-wide text-center">
          {lang === "pt" ? "Experiência em investigação aplicada" : "Applied research experience"}
        </h2>
        <div className="h-px bg-gradient-to-l from-transparent to-border-soft flex-1" />
      </div>
      <p className="text-center text-xs md:text-sm text-txt-muted mb-5 max-w-3xl mx-auto leading-relaxed">
        {lang === "pt" ? "Uma seleção de estudos profissionais e do meu contributo em cada um." : "A selection of professional studies and my contribution to each one."}
      </p>
      <div className="w-full">
            <article key={item.id} className="border border-border-soft bg-surface/40 rounded-2xl p-4 md:p-5 shadow-[0_1px_4px_rgba(44,40,34,0.04)]">
              <span className="inline-block text-[10px] uppercase tracking-wider font-bold font-mono text-olive mb-2">{lang === "pt" ? "Estudo profissional" : "Professional study"}</span>
              <h3 className="font-serif text-base font-bold text-wine leading-snug">{content.title}</h3>
              <p className="text-xs md:text-sm text-txt-muted leading-relaxed mt-2">{content.summary}</p>
              <dl className="mt-5 grid gap-4 text-xs md:text-sm leading-relaxed text-txt-muted sm:grid-cols-2">
                {[[lang === "pt" ? "Desafio" : "Challenge", content.challenge], [lang === "pt" ? "O meu contributo" : "My contribution", content.role], [lang === "pt" ? "Abordagem" : "Approach", content.approach], [lang === "pt" ? "Entrega" : "Deliverable", content.deliverable], [lang === "pt" ? "Limitações" : "Limitations", content.limit]].map(([label, text]) => (
                  <div key={label}><dt className="font-bold text-txt-main">{label}</dt><dd className="mt-1">{text}</dd></div>
                ))}
              </dl>
            </article>
            {item.id === "product-choice" && <><ChoiceDemonstration lang={lang} /><AmceLab lang={lang} /></>}
            {item.id === "concept-evaluation" && <ConceptDemonstration lang={lang} />}
      </div>
      <p className="text-[11px] text-txt-muted mt-3 leading-relaxed text-center">
        {lang === "pt" ? "Resumos profissionais com detalhes comerciais omitidos." : "Professional summaries with commercial details omitted."}
      </p>
    </section>
  );
}
