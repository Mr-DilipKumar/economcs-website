/** Draw without replacement so every matching question has the same chance. */
export function sampleQuestions<T>(pool: readonly T[], count: number): T[] {
  const copy = [...pool];
  const size = Math.min(count, copy.length);
  for (let i = 0; i < size; i++) {
    const j = i + Math.floor(Math.random() * (copy.length - i));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, size);
}
