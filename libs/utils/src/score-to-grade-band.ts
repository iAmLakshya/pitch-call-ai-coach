export function scoreToGradeBand(score?: number) {
  if (!score || score < 50) {
    return { label: 'Not Fundable Yet', grade: 'Weak' };
  } else if (score < 75) {
    return { label: 'Needs Refinement', grade: 'Average' };
  } else if (score < 89) {
    return { label: 'Viable with Minor Gaps', grade: 'Good' };
  }
  return { label: 'Backable Now', grade: 'Exceptional' };
}
