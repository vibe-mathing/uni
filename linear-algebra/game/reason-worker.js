import { findReasonPlan } from './enter-reason.js';

self.onmessage = ({data}) => {
  const {q, claim, earlier, explicit, givens, mode, rowNumber} = data;
  self.postMessage(findReasonPlan(q, claim, earlier, explicit, givens, mode, rowNumber));
};
