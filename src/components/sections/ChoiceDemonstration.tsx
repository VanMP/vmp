import React, { useState } from 'react';
import { choices, summariseChoices } from '../../data/syntheticChoice.mjs';

type Language = 'pt' | 'en';
const results = summariseChoices(choices);

export default function ChoiceDemonstration({ lang }: { lang: Language }) {
  const [scenario, setScenario] = useState<'before' | 'after'>('before');
  const [origin, setOrigin] = useState('A');
  const pt = lang === 'pt';
  const format = (n: number) => new Intl.NumberFormat(pt ? 'pt-PT' : 'en-GB', { maximumFractionDigits: 1 }).format(n);
  return (
    <section aria-labelledby="choice-demo-title" className="mt-6 rounded-2xl border border-border-soft bg-surface/40 p-4 md:p-5">
      <div className="flex flex-wrap gap-2 items-center mb-3">
        <span className="text-[10px] uppercase tracking-wider font-bold font-mono text-olive">{pt ? 'Demonstração interativa' : 'Interactive demonstration'}</span>
        <span className="rounded-full bg-wine/10 px-2 py-1 text-[10px] font-bold text-wine">{pt ? 'Dados descaracterizados' : 'Anonymized data'}</span>
      </div>
      <h3 id="choice-demo-title" className="font-serif text-base md:text-lg font-bold text-wine">{pt ? 'O que muda quando surge uma alternativa?' : 'What changes when an alternative is introduced?'}</h3>
      <p className="mt-2 text-xs md:text-sm text-txt-muted leading-relaxed">{pt ? 'Uma experiência ilustrativa inspirada na comparação de cenários do estudo. Todas as escolhas abaixo são fictícias e não reproduzem resultados comerciais.' : 'An illustrative exercise inspired by the study’s scenario comparison. Every choice below is fictional and does not reproduce commercial results.'}</p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={pt ? 'Selecionar cenário' : 'Select scenario'}>
        {(['before', 'after'] as const).map((value) => (
          <button key={value} type="button" aria-pressed={scenario === value} onClick={() => setScenario(value)} className={`rounded-full border px-3 py-2 text-xs font-bold transition-soft ${scenario === value ? 'bg-wine text-white border-wine' : 'border-border-soft text-txt-main hover:border-wine'}`}>
            {value === 'before' ? (pt ? 'Cenário 1 · sem D' : 'Scenario 1 · without D') : (pt ? 'Cenário 2 · com D' : 'Scenario 2 · with D')}
          </button>
        ))}
      </div>
      <p className="mt-4 text-xs text-txt-muted">{pt ? 'Escolhas em cada cenário: 20 respostas fictícias emparelhadas.' : 'Choices in each scenario: 20 fictional paired responses.'}</p>
      <div className="mt-3 space-y-3" aria-label={pt ? 'Proporção de escolhas por alternativa' : 'Share of choices by alternative'}>
        {results.map((row) => {
          const value = row[scenario];
          return <div key={row.id} className="grid grid-cols-[auto_1fr_auto] items-center gap-3 text-xs">
            <span className="font-bold text-txt-main w-20">{pt ? 'Alternativa' : 'Alternative'} {row.id}</span>
            <div className="h-3 rounded-full bg-border-soft/60 overflow-hidden" aria-hidden="true"><div className={`h-full rounded-full ${row.id === 'D' ? 'bg-olive' : 'bg-wine'}`} style={{ width: `${value}%` }} /></div>
            <span className="font-mono font-bold text-txt-main w-12 text-right">{format(value)}%</span>
          </div>;
        })}
      </div>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full text-xs text-left text-txt-muted border-collapse">
          <caption className="text-left font-bold text-txt-main mb-2">{pt ? 'Comparação das proporções' : 'Comparing proportions'}</caption>
          <thead><tr className="border-b border-border-soft"><th scope="col" className="py-2 pr-2">{pt ? 'Alternativa' : 'Alternative'}</th><th scope="col" className="py-2 pr-2">{pt ? 'Sem D' : 'Without D'}</th><th scope="col" className="py-2 pr-2">{pt ? 'Com D' : 'With D'}</th><th scope="col" className="py-2">{pt ? 'Diferença' : 'Difference'}</th></tr></thead>
          <tbody>{results.map((row) => <tr key={row.id} className="border-b border-border-soft/50"><th scope="row" className="py-2 pr-2 text-txt-main">{row.id}</th><td className="py-2 pr-2">{format(row.before)}% ({row.beforeCount}/20)</td><td className="py-2 pr-2">{format(row.after)}% ({row.afterCount}/20)</td><td className="py-2">{row.difference > 0 ? '+' : ''}{format(row.difference)} pp</td></tr>)}</tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-txt-muted leading-relaxed">{pt ? 'Proporção = escolhas da alternativa ÷ total de escolhas no cenário. Diferença = proporção com D − proporção sem D, em pontos percentuais (pp). D não estava disponível no primeiro cenário.' : 'Proportion = choices of the alternative ÷ total choices in the scenario. Difference = proportion with D − proportion without D, in percentage points (pp). D was unavailable in the first scenario.'}</p>
      <div className="mt-5 border-t border-border-soft pt-4">
        <h4 className="font-bold text-txt-main text-sm">{pt ? 'Para onde mudam as escolhas?' : 'Where do choices move?'}</h4>
        <p className="mt-2 text-xs text-txt-muted leading-relaxed">{pt ? 'Exemplo independente com pares fictícios, criado para ilustrar transições; não reproduz nem atribui esta análise ao estudo profissional. Selecione a escolha inicial.' : 'An independent example with fictional pairs, created to illustrate transitions; it does not reproduce or attribute this analysis to the professional study. Select an initial choice.'}</p>
        <div className="flex gap-2 mt-3" role="group" aria-label={pt ? 'Escolha inicial' : 'Initial choice'}>{['A', 'B', 'C'].map(id => <button key={id} type="button" aria-pressed={origin === id} onClick={() => setOrigin(id)} className={`rounded-full border px-4 py-2 text-xs font-bold ${origin === id ? 'bg-wine text-white border-wine' : 'border-border-soft text-txt-main'}`}>{id}</button>)}</div>
        <ul className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">{['A', 'B', 'C', 'D'].map(id => { const selected = choices.filter(([before]) => before === origin); const count = selected.filter(([, after]) => after === id).length; return <li key={id} className="rounded-lg border border-border-soft p-2 text-txt-muted"><strong className="text-txt-main">{origin} → {id}</strong><br />{count}/{selected.length} · {format(100 * count / selected.length)}%</li>; })}</ul>
        <p className="mt-2 text-xs text-txt-muted">{pt ? 'Denominador: todas as escolhas iniciais da alternativa selecionada. Esta matriz descreve o exemplo fictício e não estabelece causalidade.' : 'Denominator: all initial choices of the selected alternative. This matrix describes the fictional example and does not establish causality.'}</p>
      </div>
      <p className="mt-3 text-xs text-txt-muted leading-relaxed">{pt ? 'Esta comparação descreve escolhas fictícias: não estima vendas, significância estatística, efeitos causais ou AMCE. O laboratório seguinte ilustra o AMCE num desenho independente.' : 'This comparison describes fictional choices: it does not estimate sales, statistical significance, causal effects or AMCE. The following laboratory illustrates AMCE in an independent design.'}</p>
    </section>
  );
}
