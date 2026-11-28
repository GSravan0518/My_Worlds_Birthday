/**
 * Accurate dynamic calculation of elapsed time since December 20, 2021
 */

export interface DateStats {
  totalDays: number;
  totalDaysFormatted: string;
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function calculateElapsedSince(startDateStr: string): DateStats {
  const start = new Date(startDateStr);
  const now = new Date();

  // Total milliseconds difference
  const diffMs = Math.max(0, now.getTime() - start.getTime());
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  // Calendar year / month / day calculation
  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    // Get days in previous month
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
  const seconds = Math.floor((diffMs / 1000) % 60);

  return {
    totalDays,
    totalDaysFormatted: new Intl.NumberFormat().format(totalDays),
    years,
    months,
    days,
    hours,
    minutes,
    seconds
  };
}
