import React, { useState } from 'react';

type Language = 'pt' | 'en';
const shell = 'mt-6 rounded-2xl border border-border-soft bg-surface/40 p-4 md:p-5 text-txt-muted';
const pill = (active: boolean) => `rounded-full border px-3 py-2 text-xs font-bold ${active ? 'bg-wine text-white border-wine' : 'border-border-soft text-txt-main'}`;
function Label({ pt }: { pt: boolean }) { return <div className="flex gap-2 flex-wrap mb-3"><span className="text-[10px] uppercase tracking-wider font-bold font-mono text-olive">{pt ? 'Demonstração interativa' : 'Interactive demonstration'}</span><span className="rounded-full bg-wine/10 px-2 py-1 text-[10px] font-bold text-wine">{pt ? 'Dados descaracterizados' : 'Anonymized data'}</span></div>; }

// Created solely for the demonstration; no respondent records are reproduced.
const responses = Array.from({ length: 60 }, (_, i) => ({ group: i < 30 ? 'A' : 'B', interested: i < 21 || (i >= 30 && i < 42) }));

export function ConceptDemonstration({ lang }: { lang: Language }) {
  const [group, setGroup] = useState<'all' | 'A' | 'B'>('all');
  const pt = lang === 'pt';
  const selected = responses.filter(r => group === 'all' || r.group === group);
  const interested = selected.filter(r => r.interested).length;
  return <section className={shell} aria-labelledby="concept-demo-title"><Label pt={pt} />
    <h3 id="concept-demo-title" className="font-serif text-base md:text-lg font-bold text-wine">{pt ? 'Da seleção do público à leitura das preferências' : 'From audience screening to preference insights'}</h3>
    <p className="mt-2 text-xs md:text-sm leading-relaxed">{pt ? 'Exemplo fictício inspirado na estrutura de análise do estudo. Os grupos, respostas e valores foram criados para esta demonstração.' : 'A fictional example inspired by the study’s analysis structure. Groups, responses and values were created for this demonstration.'}</p>
    <h4 className="mt-5 text-sm font-bold text-txt-main">{pt ? '1. Percurso de seleção' : '1. Screening pathway'}</h4>
    <ol className="mt-3 grid sm:grid-cols-3 gap-2 text-xs">{(pt ? [['120','Iniciaram'],['80','Elegíveis'],['60','Respostas completas']] : [['120','Started'],['80','Eligible'],['60','Completed responses']]).map(([n,label])=><li key={n} className="rounded-xl border border-border-soft p-3"><strong className="text-lg text-wine">{n}</strong><br />{label}</li>)}</ol>
    <p className="mt-2 text-xs">{pt ? 'Cada etapa usa o seu próprio denominador: 80/120 elegíveis; 60/80 completas entre elegíveis.' : 'Each step has its own denominator: 80/120 eligible; 60/80 completed among eligible.'}</p>
    <h4 className="mt-5 text-sm font-bold text-txt-main">{pt ? '2. Interesse por segmento' : '2. Interest by segment'}</h4>
    <div className="flex gap-2 flex-wrap mt-3" role="group" aria-label={pt ? 'Segmento' : 'Segment'}>{(['all','A','B'] as const).map(g=><button type="button" key={g} aria-pressed={group===g} onClick={()=>setGroup(g)} className={pill(group===g)}>{g==='all' ? (pt ? 'Todos' : 'All') : `${pt ? 'Grupo' : 'Group'} ${g}`}</button>)}</div>
    <p className="mt-4 text-sm"><strong className="text-wine text-xl">{Math.round(100*interested/selected.length)}%</strong> {pt ? 'declaram interesse' : 'report interest'} <span className="text-xs">({interested}/{selected.length})</span></p>
    <div aria-hidden="true" className="mt-2 h-3 rounded-full bg-border-soft/60 overflow-hidden"><div className="h-full rounded-full bg-wine" style={{width:`${100*interested/selected.length}%`}} /></div>
    <div className="mt-4 overflow-x-auto"><table className="w-full text-xs text-left border-collapse"><caption className="text-left font-bold text-txt-main mb-2">{pt ? 'Base para a comparação' : 'Comparison base'}</caption><thead><tr className="border-b border-border-soft"><th scope="col" className="py-2">{pt ? 'Segmento' : 'Segment'}</th><th scope="col">{pt ? 'Interesse' : 'Interested'}</th><th scope="col">{pt ? 'Sem interesse' : 'Not interested'}</th><th scope="col">{pt ? 'Total' : 'Total'}</th></tr></thead><tbody>{(['A','B'] as const).map(g=>{const rows=responses.filter(r=>r.group===g);const n=rows.filter(r=>r.interested).length;return <tr key={g} className="border-b border-border-soft/50"><th scope="row" className="py-2">{g}</th><td>{n}</td><td>{rows.length-n}</td><td>{rows.length}</td></tr>;})}</tbody></table></div>
    <p className="mt-3 text-xs leading-relaxed">{pt ? 'Leitura: compare proporções dentro de cada grupo, e não apenas contagens. Este exemplo mostra 21/30 e 12/30; a diferença descritiva é de 30 pontos percentuais, sem concluir que existe uma diferença na população.' : 'Interpretation: compare proportions within each group, not counts alone. This example shows 21/30 and 12/30; the descriptive difference is 30 percentage points, without concluding that a population difference exists.'}</p>
    <p className="mt-4 text-xs leading-relaxed">{pt ? 'O denominador muda com o segmento selecionado. Os grupos são ilustrativos; diferenças descritivas não demonstram significância estatística, causalidade ou vendas futuras.' : 'The denominator changes with the selected segment. Groups are illustrative; descriptive differences do not establish statistical significance, causality or future sales.'}</p>
  </section>;
}
