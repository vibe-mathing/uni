import { hasDraftWork } from './proof-rows.js';

export const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
};
export const rowsKey = id => `uni.la.play.${id}`;
export const solvedKey = id => `uni.la.solved.${id}`;
export const modelLoadedKey = id => `uni.la.modelLoaded.${id}`;

export function proofProgress(id) {
  const solved = store.get(solvedKey(id), false);
  return {solved, inProgress: !solved && hasDraftWork(store.get(rowsKey(id), null)),
    modelLoaded: store.get(modelLoadedKey(id), false)};
}
