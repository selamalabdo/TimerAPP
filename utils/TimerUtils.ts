// utils/TimerUtils.ts
export const formatTime = (ms: number): string => {
  const totalSeconds = Math.floor(ms / 1000);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const hours = Math.floor(totalMinutes / 60);

  // Tek haneli sayıların önüne '0' ekler
  const pad = (num: number): string => (num < 10 ? '0' + num : String(num));

  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
};