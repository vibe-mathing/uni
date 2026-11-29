import { number, operated, reduced } from './gaussian.js';

// Input is interpreted in the specified field. In particular, a denominator
// divisible by p cannot be inverted, even if the written fraction cancels in ℚ.
export function rowScalar(value, modulus) {
  if (String(value).length > 64) throw new Error('number');
  const valueQ = number(value);
  if (!modulus) return valueQ;
  const p = BigInt(modulus);
  const raw = String(value).trim().replaceAll('−','-');
  const decimals = raw.split('.')[1]?.length || 0;
  const denominator = raw.includes('/') ? BigInt(raw.split('/')[1].trim()) : 10n ** BigInt(decimals);
  if (denominator % p === 0n) throw new Error('denominator');
  const [n,d = 1n] = valueQ.split('/').map(BigInt);
  const mod = x => (x % p + p) % p;
  for (let inv = 1n; inv < p; inv++) {
    if (mod(inv * d) === 1n) return String(mod(n * inv));
  }
  throw new Error('denominator');
}

function run(config, steps, visit) {
  let matrix = config.matrix.map(row => row.map(v => rowScalar(v,config.modulus)));
  const prior = [];
  for (const command of steps) {
    const {kind,target,source} = command;
    if (!Number.isInteger(target) || !matrix[target] ||
        (kind !== 'scale' && (!Number.isInteger(source) || !matrix[source]))) throw new Error('row');
    const op = {kind,target,source, factor:kind === 'swap' ? '' : rowScalar(command.factor,config.modulus)};
    let next = operated(matrix,op);
    if (config.modulus) next = next.map(row => row.map(v => rowScalar(v,config.modulus)));
    if (config.acceptOperation && !config.acceptOperation(matrix,op,next,prior)) throw new Error('algorithm');
    visit?.(op,matrix);
    matrix = next;
    prior.push(op);
  }
  return matrix;
}

export function replayReduction(config, steps, visit) {
  if (!Array.isArray(steps)) throw new Error('operation');
  return run(config,steps,visit);
}

export function reductionDone(config, steps) {
  try {
    const matrix = replayReduction(config,steps);
    if (config.acceptMatrix) return config.acceptMatrix(matrix);
    return config.target ? config.target.every((row,i) => row.every((v,j) => matrix[i][j] === rowScalar(v,config.modulus)))
      : reduced(matrix);
  } catch { return false; }
}
