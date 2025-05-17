export function getValueColor(percentage = 0): string {
  if (percentage <= 25) {
    return '#EF4444'; // Red for low values (0-25%)
  } else if (percentage <= 50) {
    return '#F97316'; // Orange for low-mid values (26-50%)
  } else if (percentage <= 75) {
    return '#FFD54F'; // Yellow/Gold for mid-high values (51-75%)
  } else {
    return '#10B981'; // Green for high values (76-100%)
  }
}
