import type { StudentAnswer } from './types';

export function filterAnswers(data: StudentAnswer[], q: string, selectedClass = ''): StudentAnswer[] {
  const s = (q || '').toLowerCase();
  return data.filter(item => {
    const matchesSearch =
      item.nama?.toLowerCase().includes(s) ||
      item.kelas?.toLowerCase().includes(s) ||
      item.subject?.toLowerCase().includes(s);
    const matchesClass = !selectedClass || item.kelas === selectedClass;
    return matchesSearch && matchesClass;
  });
}
