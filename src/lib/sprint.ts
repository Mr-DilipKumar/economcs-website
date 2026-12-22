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

/**
 * Filter a sprint pool to exclude already-answered questions when enabled.
 * Returns both the filtered pool and how many matching questions were skipped.
 */
export function excludeAnsweredQuestions<T extends { id: string }>(
  pool: readonly T[],
  answeredMap: Readonly<Record<string, unknown>>,
  skipAnswered: boolean
): { eligible: T[]; skippedCount: number } {
  if (!skipAnswered) {
    return { eligible: [...pool], skippedCount: 0 };
  }
  const eligible: T[] = [];
  let skippedCount = 0;
  for (const item of pool) {
    if (answeredMap[item.id]) {
      skippedCount += 1;
    } else {
      eligible.push(item);
    }
  }
  return { eligible, skippedCount };
}

/**
 * Decide whether a question should stay visible under the "Unattempted" drill
 * filter. Questions answered during the current view stay visible until the
 * user paginates, changes filters, or clears them so explanations stay readable.
 */
export function shouldShowInDrillList(
  questionId: string,
  statusFilter: string,
  answeredMap: Readonly<Record<string, unknown>>,
  sessionAnsweredIds: ReadonlySet<string>
): boolean {
  if (statusFilter !== "unattempted") return true;
  if (!answeredMap[questionId]) return true;
  return sessionAnsweredIds.has(questionId);
}
