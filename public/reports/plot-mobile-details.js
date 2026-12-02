(() => {
  const plot = document.querySelector('.plotly-graph-div');
  if (!plot || typeof plot.on !== 'function') return;

  let viewport;
  try { viewport = window.parent.matchMedia('(max-width: 767px)'); }
  catch { viewport = window.matchMedia('(max-width: 767px)'); }
  const updateViewport = () => document.documentElement.classList.toggle('mobile-plot', viewport.matches);
  updateViewport();
  viewport.addEventListener('change', updateViewport);

  const english = document.documentElement.lang.startsWith('en');
  const details = document.createElement('div');
  details.className = 'mobile-plot-details';
  details.setAttribute('role', 'status');
  details.setAttribute('aria-live', 'polite');
  details.textContent = english
    ? 'Select a point to read its details here. Original comments are in Portuguese.'
    : 'Selecione um ponto para ler os detalhes aqui.';
  document.body.appendChild(details);

  function showPoint(event, reveal = false) {
    const raw = event?.points?.[0]?.customdata;
    const value = Array.isArray(raw) ? raw[0] : raw;
    if (typeof value !== 'string') return;
    const withLines = value.replace(/<br\s*\/?\s*>/gi, '\n');
    const parsed = new DOMParser().parseFromString(withLines, 'text/html');
    details.textContent = parsed.body.textContent || '';
    if (reveal) details.scrollIntoView({ block: 'nearest' });
  }

  plot.on('plotly_click', event => { if (viewport.matches) showPoint(event, true); });
  plot.on('plotly_hover', event => {
    if (viewport.matches && matchMedia('(hover: hover)').matches) showPoint(event);
  });
})();
