interface ModerationClassification {
  offensiveFlagged: boolean
  confidenceScore: number
}

const THRESHOLD = 0.5

function scoreMatchesFlag(flagged: boolean, score: number): boolean {
  return score > THRESHOLD
}

export function notFlagged(output: ModerationClassification): boolean {
  return output.offensiveFlagged === false
    && scoreMatchesFlag(output.offensiveFlagged, output.confidenceScore)
}

export function offensiveFlagged(output: ModerationClassification): boolean {
  return output.offensiveFlagged === true
    && scoreMatchesFlag(output.offensiveFlagged, output.confidenceScore)
}
