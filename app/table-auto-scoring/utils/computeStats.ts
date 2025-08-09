import type { Statistics, StudentAnswer } from './types';

export function computeStats(data: StudentAnswer[]): Statistics {
  const total = data.length;
  const scores = total ? data.map(d => Number(d.score || 0)) : [0];
  const average = total ? Math.round(scores.reduce((a, b) => a + b, 0) / total) : 0;
  const highest = Math.max(...scores);
  const totalClasses = new Set(data.map(d => d.kelas)).size;
  return { totalStudents: total, averageScore: average, highestScore: highest, totalClasses };
}
