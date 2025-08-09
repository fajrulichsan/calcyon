import { message } from 'antd';
import type { RcFile } from 'antd/es/upload';
import { uploadToSupabase } from '../../../lib/uploadToSupabase';

export async function customUpload(
  file: RcFile,
  setUploading?: (v: boolean) => void
): Promise<string> {
  try {
    setUploading?.(true);
    const imageUrl = await uploadToSupabase(file, 'calcyon', 'koreksi');
    message.success(`Gambar ${file.name} berhasil diupload!`);
    return imageUrl;
  } catch (e) {
    console.error('Upload error:', e);
    message.error(`Gagal mengupload gambar ${file.name}`);
    throw e;
  } finally {
    setUploading?.(false);
  }
}
