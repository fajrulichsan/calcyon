import { message } from 'antd';
import { studentAnswerService } from '../../../lib/crudAutoScoring';
import type { StudentAnswer } from './types';

export async function loadAnswers(): Promise<StudentAnswer[]> {
  try {
    const { data, error } = await studentAnswerService.getAllAnswers();
    if (error) throw error;
    const mapped: StudentAnswer[] = (data || []).map((item: any) => ({
      id: item.id,
      nama: item.nama,
      kelas: item.kelas,
      jawaban: item.jawaban,
      imageUrls: item.image_urls,
      score: item.score,
      submittedAt: item.submitted_at,
      subject: item.subject,
    }));
    return mapped;
  } catch (e) {
    console.error('Load answers error:', e);
    message.error('Gagal memuat data jawaban!');
    return [];
  }
}
