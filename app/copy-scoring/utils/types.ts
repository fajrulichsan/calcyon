import type { UploadFile } from 'antd/es/upload';

export interface StudentAnswer {
  id: number;
  nama: string;
  kelas: string;
  jawaban: string;
  imageUrls: string[];
  score: number;
  submittedAt: string;
  subject: string;
  soal?: string;
}

export interface FormValues {
  nama: string;
  kelas: string;
  jawaban: string;
  score: number;
  subject: string;
  images?: UploadFile[];
}

export interface Statistics {
  totalStudents: number;
  averageScore: number;
  highestScore: number;
  totalClasses: number;
}
