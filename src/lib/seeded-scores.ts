function hashSeed(input: string): number {
  let hash = 2166136261;

  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

function mulberry32(seed: number) {
  let state = seed;

  return () => {
    state += 0x6d2b79f5;
    let value = Math.imul(state ^ (state >>> 15), state | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function createSeededRng(reportId: string, modelName: string) {
  const seed = hashSeed(`${reportId}::${modelName}`);
  return mulberry32(seed);
}

/** Deterministic 0–100 score for a report + model pair. */
export function getSeededScore(reportId: string, modelName: string): number {
  const random = createSeededRng(reportId, modelName);
  return Math.round(random() * 100);
}

/** Deterministic score bundle used by report views. */
export function getSeededScores(reportId: string, modelName: string) {
  const random = createSeededRng(reportId, modelName);

  return {
    visibility: Math.round(random() * 100),
    accuracy: Math.round(random() * 100),
    coverage: Math.round(random() * 100),
    overall: Math.round(random() * 100),
  };
}
