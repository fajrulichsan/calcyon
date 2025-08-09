import { message } from 'antd';
import type { UploadFile } from 'antd/es/upload';
import { studentAnswerService } from '../../../lib/crudAutoScoring';
import type { FormValues, StudentAnswer } from './types';

export async function handleSubmit({
  values,
  editingRecord,
  fileList,
  afterSave,
  setLoading,
}: {
  values: FormValues;
  editingRecord: StudentAnswer | null;
  fileList: UploadFile[];
  afterSave: () => Promise<void> | void;
  setLoading?: (v: boolean) => void;
}) {
  setLoading?.(true);
  try {
    const imageUrls: string[] = fileList.map(f => f.url!).filter(Boolean);

    // Kalau kamu punya fields skor per-subsoal, bisa diolah di sini (sementara score total saja):
    const payload = {
      nama: values.nama,
      kelas: values.kelas,
      jawaban: values.jawaban,
      imageUrls,
      score: values.score,
      subject: values.subject,
      submittedAt: new Date().toISOString(),
    };

    if (editingRecord) {
      const { error } = await studentAnswerService.updateAnswer(editingRecord.id, payload);
      if (error) throw error;
      message.success('Data jawaban berhasil diperbarui!');
    } else {
      const { error } = await studentAnswerService.createAnswer(payload);
      if (error) throw error;
      message.success('Jawaban siswa berhasil ditambahkan!');
    }

    await afterSave();
  } catch (e) {
    console.error('Submit error:', e);
    message.error('Terjadi kesalahan saat menyimpan data');
  } finally {
    setLoading?.(false);
  }
}
