// Fictional paired choices, constructed for the portfolio demonstration.
export const choices = [
  ['A', 'A'], ['A', 'A'], ['A', 'A'], ['A', 'A'], ['A', 'D'], ['A', 'D'], ['A', 'D'], ['A', 'B'],
  ['B', 'B'], ['B', 'B'], ['B', 'B'], ['B', 'B'], ['B', 'B'], ['B', 'D'],
  ['C', 'C'], ['C', 'C'], ['C', 'C'], ['C', 'C'], ['C', 'D'], ['C', 'D'],
];

export const alternatives = ['A', 'B', 'C', 'D'];

export function summariseChoices(rows) {
  if (!rows.length) throw new Error('At least one paired choice is required');
  const allowed = new Set(alternatives);
  if (rows.some(([before, after]) => !allowed.has(before) || before === 'D' || !allowed.has(after))) {
    throw new Error('Invalid choice for scenario');
  }
  return alternatives.map((id) => {
    const beforeCount = rows.filter(([before]) => before === id).length;
    const afterCount = rows.filter(([, after]) => after === id).length;
    const before = 100 * beforeCount / rows.length;
    const after = 100 * afterCount / rows.length;
    return { id, beforeCount, afterCount, before, after, difference: after - before };
  });
}
