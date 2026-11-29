import { artifacts, finale } from './bank.js';
export const key = 'yoyo-museum-docent-v1';
export const blank = () => ({stamps: [], solved: [], research: []});
export const same = (actual, expected) => Array.isArray(actual) && actual.length === expected.length && actual.every((n,i) => n === expected[i]);
export function recover(raw) {
  const ids = (values, limit) => Array.isArray(values) ? [...new Set(values.filter(n => Number.isInteger(n) && n >= 0 && n < limit))] : [];
  if (!raw || typeof raw !== 'object') return blank();
  return {stamps:ids(raw.stamps, artifacts.length), solved:ids(raw.solved, finale.length), research:ids(raw.research, artifacts.length)};
}
