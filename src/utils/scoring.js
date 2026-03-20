const VALID_SET = new Set([1, 3, 5, 7])

/**
 * Returns true iff the group has exactly 4 entries,
 * all values in {1,3,5,7}, and no duplicates (sum = 16).
 */
export function validateGroup(groupAnswers) {
  const vals = Object.values(groupAnswers).map(Number)
  if (vals.length !== 4) return false
  if (!vals.every(v => VALID_SET.has(v))) return false
  return new Set(vals).size === 4
}

/**
 * Returns true iff every question group has a valid answer set.
 */
export function isAllValid(answers, questions) {
  return questions.every(q => validateGroup(answers[q.id] ?? {}))
}

/**
 * Sums each DISC key across all groups.
 * Range: 7–49 per dimension.
 */
export function calcScores(answers) {
  return ['D', 'I', 'S', 'C'].reduce((acc, key) => {
    acc[key] = Object.values(answers).reduce(
      (sum, group) => sum + (Number(group[key]) || 0),
      0
    )
    return acc
  }, {})
}

/**
 * Returns the key with the highest score.
 */
export function getDominantType(scores) {
  return Object.entries(scores).reduce(
    (best, [key, val]) => (val > best[1] ? [key, val] : best),
    ['D', 0]
  )[0]
}
