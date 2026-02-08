
export const calculatePace = (distance: number, durationStr: string): { paceStr: string, isFast: boolean } => {
  if (distance <= 0) return { paceStr: "0'00\"", isFast: false };
  
  const parts = durationStr.split(':').map(Number);
  let totalSeconds = 0;
  if (parts.length === 3) {
    totalSeconds = parts[0] * 3600 + parts[1] * 60 + parts[2];
  } else if (parts.length === 2) {
    totalSeconds = parts[0] * 60 + parts[1];
  }

  const secondsPerKm = totalSeconds / distance;
  const minutes = Math.floor(secondsPerKm / 60);
  const seconds = Math.floor(secondsPerKm % 60);

  // Pace warning threshold: faster than 3:00 min/km is extremely high
  const isFast = secondsPerKm < 180; 

  return {
    paceStr: `${minutes}'${seconds.toString().padStart(2, '0')}"`,
    isFast
  };
};

export const calculateCalories = (distance: number, weight: number = 73): number => {
  // Simple formula: ~1.03 kcal per kg per km
  return Math.round(1.03 * weight * distance);
};

export const formatDisplayDate = (dateStr: string, timeStr: string): string => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
  let formattedDate = date.toLocaleDateString('ru-RU', options);
  
  // Очищаем от лишних символов и приводим к нужному виду
  formattedDate = formattedDate.replace(' г.', '').replace(' г', '').trim();
  
  return `${formattedDate} Г. В ${timeStr}`;
};
