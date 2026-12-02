const VERBS = ['Write', 'Review', 'Plan', 'Fix', 'Ship', 'Test', 'Refactor', 'Draft'];
const NOUNS = ['report', 'pull request', 'roadmap', 'login bug', 'release', 'invoice', 'design doc', 'onboarding'];

export function makeSampleTexts(count, offset = 0) {
  return Array.from({ length: count }, (_, i) => {
    const n = i + offset;
    return `${VERBS[n % VERBS.length]} ${NOUNS[(n * 3) % NOUNS.length]} #${n + 1}`;
  });
}
