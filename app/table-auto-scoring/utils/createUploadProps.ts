import type { UploadFile, UploadProps, RcFile } from 'antd/es/upload';
import { message } from 'antd';

export function createUploadProps(
  fileList: UploadFile[],
  setFileList: (updater: (prev: UploadFile[]) => UploadFile[] | UploadFile[]) => void,
  setUploadedImageUrls: (updater: (prev: string[]) => string[] | string[]) => void,
  doUpload: (file: RcFile) => Promise<string>,
  options?: { maxCount?: number; maxMB?: number }
): UploadProps {
  const maxCount = options?.maxCount ?? 4;
  const maxMB = options?.maxMB ?? 5;

  return {
    name: 'file',
    listType: 'picture-card',
    multiple: true,
    maxCount,
    fileList,
    showUploadList: { showPreviewIcon: true, showRemoveIcon: true, showDownloadIcon: false },
    beforeUpload: (file: RcFile): boolean => {
      const isImage = file.type.startsWith('image/');
      if (!isImage) { message.error('Hanya file gambar yang diperbolehkan!'); return false; }
      const isLt = file.size / 1024 / 1024 < maxMB;
      if (!isLt) { message.error(`Ukuran gambar harus < ${maxMB}MB!`); return false; }
      if (fileList.length >= maxCount) { message.error(`Maksimal ${maxCount} gambar!`); return false; }

      doUpload(file).then((url) => {
        const newFile: UploadFile = { uid: file.uid, name: file.name, status: 'done', url, thumbUrl: url };
        setFileList(prev => [...prev, newFile]);
        setUploadedImageUrls(prev => [...prev, url]);
      }).catch(() => {});
      return false; // stop default upload
    },
    onRemove: (file) => {
      setFileList(prev => prev.filter(f => f.uid !== file.uid));
      if (file.url) {
        setUploadedImageUrls(prev => prev.filter(u => u !== file.url));
      }
    },
  };
}
