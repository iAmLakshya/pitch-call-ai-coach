/**
 * Converts seconds to formatted time string.
 * Returns mm:ss format if less than 60 minutes, otherwise returns hh:mm:ss
 *
 * @param seconds - The number of seconds to convert
 * @returns A string in either mm:ss or hh:mm:ss format
 */
export const formatTime = (seconds: number): string => {
  // Handle negative values or NaN
  if (isNaN(seconds) || seconds < 0) {
    return '00:00';
  }

  // Calculate hours, minutes, and remaining seconds
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  // Format with leading zeros
  const formattedMinutes = minutes.toString().padStart(2, '0');
  const formattedSeconds = remainingSeconds.toString().padStart(2, '0');

  // Use hh:mm:ss format if time exceeds 59 minutes
  if (hours > 0) {
    const formattedHours = hours.toString().padStart(2, '0');
    return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
  }

  // Otherwise use mm:ss format
  return `${formattedMinutes}:${formattedSeconds}`;
};
