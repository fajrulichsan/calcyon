import { message } from 'antd';
import { studentAnswerService } from '../../../lib/crudAutoScoring';

export async function handleDelete(id: number, reload: () => Promise<void> | void, setLoading?: (v: boolean) => void) {
  setLoading?.(true);
  try {
    const { error } = await studentAnswerService.deleteAnswer(id);
    if (error) throw error;
    message.success('Data berhasil dihapus');
    await reload();
  } catch (e) {
    console.error('Delete error:', e);
    message.error('Gagal menghapus data!');
  } finally {
    setLoading?.(false);
  }
}
