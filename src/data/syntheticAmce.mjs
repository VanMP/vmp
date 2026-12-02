// Artificial balanced 2x2 profile experiment, deliberately constructed for illustration.
const cells = [
  { price: 'low', battery: 'standard', chosen: 28 },
  { price: 'high', battery: 'standard', chosen: 20 },
  { price: 'low', battery: 'long', chosen: 33 },
  { price: 'high', battery: 'long', chosen: 25 },
];
export const profiles = cells.flatMap(cell => Array.from({ length: 40 }, (_, i) => ({ price: cell.price, battery: cell.battery, chosen: Number(i < cell.chosen) })));
export function estimateAmce(rows, attribute, reference, comparison, other, otherLevels) {
  if (!otherLevels.length) throw new Error('No marginalisation levels');
  const strata = otherLevels.map(level => {
    const ref = rows.filter(r => r[attribute] === reference && r[other] === level);
    const cmp = rows.filter(r => r[attribute] === comparison && r[other] === level);
    if (!ref.length || !cmp.length) throw new Error('Missing design cell');
    const mean = rs => rs.reduce((s, r) => s + r.chosen, 0) / rs.length;
    return { level, reference: mean(ref), comparison: mean(cmp), difference: mean(cmp) - mean(ref), referenceN: ref.length, comparisonN: cmp.length };
  });
  return { strata, estimate: strata.reduce((s, row) => s + row.difference, 0) / strata.length };
}
