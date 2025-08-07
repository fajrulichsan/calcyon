'use client';

import React, { useState, useEffect } from 'react';
import {
  Table,
  Button,
  Form,
  Input,
  message,
  Card,
  Typography,
  Select,
  Badge,
  Modal
} from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';

import { UploadFile, UploadProps, RcFile } from 'antd/es/upload';
import CorrectionResponsePage from '../auto-scoring/page';
import { studentAnswerService } from '../../lib/crudAutoScoring'; 
import StatisticsCards from './component/StatisticsCards';
import AnswerFormModal from './component/AnswerFormModal';
import { getStudentAnswerColumns } from './component/StudentAnswerColumns';
import ImagePreviewModal from './component/ImagePreviewModal';
import { Loader } from 'lucide-react';

const { Title, Text } = Typography;

// TypeScript Interfaces
interface StudentAnswer {
  id: number;
  nama: string;
  kelas: string;
  jawaban: string;
  imageUrls: string[]; // Changed from imageUrl to imageUrls array
  score: number;
  submittedAt: string;
  subject: string;
}

interface FormValues {
  nama: string;
  kelas: string;
  jawaban: string;
  score: number;
  subject: string;
  images?: UploadFile[]; // Changed from image to images
}

interface Statistics {
  totalStudents: number;
  averageScore: number;
  highestScore: number;
  totalClasses: number;
}

interface ScoreTag {
  color: 'success' | 'warning' | 'processing' | 'error';
  text: string;
}

// Mock data untuk demo
const initialData: StudentAnswer[] = [
  {
    id: 1,
    nama: 'Ahmad Rizki',
    kelas: 'X-1',
    jawaban: 'Jawaban lengkap mengenai integral...',
    imageUrls: [
      'https://via.placeholder.com/300x400/4CAF50/white?text=Math+Solution+1',
      'https://via.placeholder.com/300x400/2196F3/white?text=Math+Solution+2'
    ],
    score: 85,
    submittedAt: '2025-01-15 10:30:00',
    subject: 'Matematika'
  }
];

const StudentAnswersTable: React.FC = () => {
  const [data, setData] = useState<StudentAnswer[]>(initialData);
  const [loading, setLoading] = useState<boolean>(false);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [editingRecord, setEditingRecord] = useState<StudentAnswer | null>(null);
  const [previewVisible, setPreviewVisible] = useState<boolean>(false);
  const [previewImages, setPreviewImages] = useState<string[]>([]);
  const [previewIndex, setPreviewIndex] = useState<number>(0);
  const [form] = Form.useForm<FormValues>();
  const [searchText, setSearchText] = useState<string>('');
  const [selectedClass, setSelectedClass] = useState<string>('');
  const [uploadedImageUrls, setUploadedImageUrls] = useState<string[]>([]); // Changed to array
  const [uploading, setUploading] = useState<boolean>(false);
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  const [correctionModalOpen, setCorrectionModalOpen] = useState(false);
  const [correctionResponse, setCorrectionResponse] = useState('');
  const [correctionLoading, setCorrectionLoading] = useState(false);
  const [correctionError, setCorrectionError] = useState('');
  const [currentCorrection, setCurrentCorrection] = useState<StudentAnswer | null>(null);

  useEffect(() => {
    loadAnswers();
  }, []);

  // Filter data berdasarkan pencarian dan kelas
  const filteredData: StudentAnswer[] = data.filter((item: StudentAnswer) => {
    const matchesSearch = item.nama.toLowerCase().includes(searchText.toLowerCase()) ||
                         item.kelas.toLowerCase().includes(searchText.toLowerCase()) ||
                         item.subject.toLowerCase().includes(searchText.toLowerCase());
    const matchesClass = selectedClass === '' || item.kelas === selectedClass;
    return matchesSearch && matchesClass;
  });

  // Statistik
  const stats: Statistics = {
    totalStudents: data.length,
    averageScore: Math.round(data.reduce((sum: number, item: StudentAnswer) => sum + item.score, 0) / data.length),
    highestScore: Math.max(...data.map((item: StudentAnswer) => item.score)),
    totalClasses: new Set(data.map((item: StudentAnswer) => item.kelas)).size
  };

  // Function untuk mengkonversi file ke base64
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        // Remove data:image/jpeg;base64, prefix
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = (error) => reject(error);
    });
  };

const customUpload = async (file: RcFile): Promise<string> => {
    try {
      setUploading(true);
  
      // Convert file to base64 (tanpa prefix)
      const base64 = await fileToBase64(file);
  
      // Upload ke API Next.js (bukan langsung ke S3)
      const response = await fetch('/api/upload-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          base64,
          contentType: file.type,
        }),
      });
  
      if (!response.ok) throw new Error('Upload failed');
  
      const data = await response.json();
      const imageUrl = data.url;
  
      setUploadedImageUrls(prev => [...prev, imageUrl]);
      message.success(`Gambar ${file.name} berhasil diupload ke S3!`);
      return imageUrl;
    } catch (error) {
      console.error('Upload error:', error);
      message.error(`Gagal mengupload gambar ${file.name} ke S3`);
      throw error;
    } finally {
      setUploading(false);
    }
  };

  const loadAnswers = async () => {
    try {
      const { data: fetchedData, error } = await studentAnswerService.getAllAnswers();
      if (error) throw error;

      // Mapping data Supabase ke format StudentAnswer (opsional, tergantung schema tabel kamu)
      const mappedData = (fetchedData || []).map((item: any) => ({
        id: item.id,
        nama: item.nama,
        kelas: item.kelas,            // pastikan field ada
        jawaban: item.jawaban,
        imageUrls: item.image_urls,
        score: item.score,
        submittedAt: item.submitted_at,
        subject: item.subject,        // pastikan field ada
      }));
      setData(mappedData);
    } catch (error) {
      message.error('Gagal memuat data jawaban!');
      console.error('Load answers error:', error);
    }
  }
  

  const handleEdit = (record: StudentAnswer): void => {
    setEditingRecord(record);
    form.setFieldsValue({
      nama: record.nama,
      kelas: record.kelas,
      jawaban: record.jawaban,
      score: record.score,
      subject: record.subject
    });
    
    // Set existing images for editing
    setUploadedImageUrls(record.imageUrls);
    const existingFileList: UploadFile[] = record.imageUrls.map((url, index) => ({
      uid: `existing-${index}`,
      name: `image-${index + 1}`,
      status: 'done',
      url: url,
      thumbUrl: url
    }));
    setFileList(existingFileList);
    
    setModalVisible(true);
  };
  
  const handleSubmit = async (values: FormValues): Promise<void> => {
    setLoading(true);
    try {
      // Ambil imageUrls dari fileList
      const imageUrls: string[] = fileList.map(f => f.url!).filter(Boolean);
  
      // Siapkan objek score sesuai kebutuhan
      const score: Record<string, number> = {};
      Object.keys(values).forEach(key => {
        if (key.startsWith('score')) {
          score[key.replace('score', '')] = Number(values[key]);
        }
      });
  
      // Data untuk Supabase
      const answerData = {
        nama: values.nama,
        jawaban: values.jawaban,
        imageUrls,
        score,
        submittedAt: new Date().toISOString(),
        // kelas: values.kelas,        // kalau ada di form, tambahkan
        // subject: values.subject,    // kalau ada di form, tambahkan
      };
  
      if (editingRecord) {
        // Jika edit, update record ke Supabase
        const { data: updated, error } = await studentAnswerService.updateAnswer(editingRecord.id, answerData);
        if (error) throw error;
        message.success('Data jawaban berhasil diperbarui!');
      } else {
        // Jika tambah baru, insert ke Supabase
        const { data: created, error } = await studentAnswerService.createAnswer(answerData);
        if (error) throw error;
        message.success('Jawaban siswa berhasil ditambahkan!');
      }
  
      await loadAnswers();
      setModalVisible(false);
      form.resetFields();
      setEditingRecord(null);
      setUploadedImageUrls([]);
      setFileList([]);
    } catch (error) {
      message.error('Terjadi kesalahan saat menyimpan data');
      console.error('Submit error:', error);
    }
    setLoading(false);
  };
  

  const handleDelete = async (id: number): Promise<void> => {
    setLoading(true);
    try {
      const { error } = await studentAnswerService.deleteAnswer(id);
      if (error) throw error;
  
      message.success('Data berhasil dihapus');
      await loadAnswers(); // reload data dari Supabase
    } catch (error) {
      message.error('Gagal menghapus data!');
      console.error('Delete error:', error);
    }
    setLoading(false);
  };

  const handleCorrection = async (record: StudentAnswer) => {
    setCurrentCorrection(record);
    setCorrectionResponse('');
    setCorrectionError('');
    setCorrectionModalOpen(true);
    setCorrectionLoading(true);
  
    try {
      // Kirim ke API /api/auto-scoring
      const res = await fetch('/api/auto-scoring', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // body: JSON.stringify({
        //   mahasiswaInfo: {
        //     nama: 'Ahmad Rizki',
        //     nim: '123456789',
        //     kelas: 'MTK-A'
        //   },
        //   // imageJawaban: record.imageUrls,
        // })
      });
  
      // if (!res.ok) throw new Error('No response body from API');
      // Stream response
      const reader = res.body ? res.body.getReader() : null;
      const decoder = new TextDecoder();
      let fullText = '';
  
      while (reader) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');
        for (const line of lines) {
          if (line.startsWith('data: ') && line !== 'data: [DONE]') {
            try {
              const data = JSON.parse(line.slice(6));
              const content = data.choices?.[0]?.delta?.content || '';
              if (content) {
                fullText += content;
                setCorrectionResponse(fullText); // update state for live streaming effect
              }
            } catch (e) { }
          }
        }
      }
    } catch (err: any) {
      setCorrectionError(err.message);
    }
    setCorrectionLoading(false);
  };
  


const uploadProps: UploadProps = {
    name: 'file',
    listType: 'picture-card',
    multiple: true,
    maxCount: 10, // Allow max 10 images
    fileList: fileList,
    showUploadList: {
      showPreviewIcon: true,
      showRemoveIcon: true,
      showDownloadIcon: false
    },
    beforeUpload: (file: RcFile): boolean => {
      const isImage = file.type.startsWith('image/');
      if (!isImage) {
        message.error('Hanya file gambar yang diperbolehkan!');
        return false;
      }
      const isLt5M = file.size / 1024 / 1024 < 5;
      if (!isLt5M) {
        message.error('Ukuran gambar harus kurang dari 5MB!');
        return false;
      }
      if (fileList.length >= 10) {
        message.error('Maksimal 10 gambar yang dapat diupload!');
        return false;
      }
      // Upload ke S3
      customUpload(file).then((url) => {
        const newFile: UploadFile = {
          uid: file.uid,
          name: file.name,
          status: 'done',
          url: url,
          thumbUrl: url
        };
        setFileList(prev => [...prev, newFile]);
        setUploadedImageUrls(prev => [...prev, url]);
      }).catch(console.error);
      return false; // Prevent default upload behavior
    },
    onRemove: (file: UploadFile) => {
      setFileList(prev => prev.filter(f => f.uid !== file.uid));
      if (file.url) {
        setUploadedImageUrls(prev => prev.filter(url => url !== file.url));
      }
      message.info(`Gambar ${file.name} dihapus`);
    },
    onPreview: (file: UploadFile) => {
      if (file.url) {
        setPreviewImages(fileList.map(f => f.url!).filter(Boolean)); // Semua image yang ada di fileList
        setPreviewIndex(fileList.findIndex(f => f.uid === file.uid));
        setPreviewVisible(true);
      }
    }
  };
  

  const columns = getStudentAnswerColumns({
    setPreviewImages,
    setPreviewIndex,
    setPreviewVisible,
    handleEdit,
    handleDelete,
    handleCorrection
  });

  const renderMarkdown = (text : any) => {
    if (!text) return '';
    
    // Simple markdown to HTML conversion
    let html = text
      // Headers
      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold text-blue-600 mt-4 mb-2">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-blue-800 mt-6 mb-3">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold text-blue-900 mt-8 mb-4">$1</h1>')
      // Bold
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-800">$1</strong>')
      // Lists
      .replace(/^- (.*$)/gim, '<li class="ml-4 mb-1">• $1</li>')
      // Line breaks
      .replace(/\n/g, '<br>');

    // Basic LaTeX rendering (simplified)
    html = html
      .replace(/\$\$(.*?)\$\$/g, '<div class="math-block bg-blue-50 p-3 my-2 rounded border-l-4 border-blue-400 font-mono text-blue-800">$1</div>')
      .replace(/\$(.*?)\$/g, '<span class="math-inline bg-blue-100 px-1 rounded font-mono text-blue-700">$1</span>');

    return html;
  };

  

  return (
    <div style={{ padding: 24, background: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ marginBottom: 24 }}>
        <Title level={2} style={{ margin: 0, color: '#1890ff' }}>
          📚 Dashboard Jawaban Siswa
        </Title>
        <Text type="secondary">
          Kelola dan pantau semua jawaban siswa dengan mudah
        </Text>
      </div>

        {/* Statistics Cards */}
        <StatisticsCards stats={stats} />

      <Card 
        style={{ 
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          borderRadius: 12
        }}
      >
        {/* Header dengan Controls */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: 24,
          flexWrap: 'wrap',
          gap: 16
        }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Input
              placeholder="Cari nama siswa"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: 280 }}
            />
          </div>
          
          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            onClick={() => setModalVisible(true)}
            size="large"
            style={{ 
              borderRadius: 8,
              boxShadow: '0 2px 8px rgba(24, 144, 255, 0.3)'
            }}
          >
            Tambah Jawaban
          </Button>
        </div>

        <Badge.Ribbon 
          text={`${filteredData.length} Jawaban`} 
          color="blue"
        >
          <Table<StudentAnswer>
            columns={columns}
            dataSource={filteredData}
            rowKey="id"
            loading={loading}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total: number, range: [number, number]) => 
                `${range[0]}-${range[1]} dari ${total} jawaban`,
            }}
            scroll={{ x: 1200 }}
            style={{ 
              borderRadius: 8,
              overflow: 'hidden'
            }}
          />
        </Badge.Ribbon>
      </Card>

      {/* Modal Form */}
      <AnswerFormModal
        visible={modalVisible}
        loading={loading}
        uploading={uploading}
        form={form}
        editingRecord={editingRecord}
        fileList={fileList}
        uploadProps={uploadProps}
        onCancel={() => {
            setModalVisible(false);
            setEditingRecord(null);
            setUploadedImageUrls([]);
            setFileList([]);
            form.resetFields();
        }}
        onFinish={handleSubmit}
        setUploadedImageUrls={setUploadedImageUrls}
        setFileList={setFileList}
        />

        <ImagePreviewModal
            visible={previewVisible}
            images={previewImages}
            index={previewIndex}
            setPreviewIndex={setPreviewIndex}
            onClose={() => setPreviewVisible(false)}
        />

      <Modal
        title="🧠 Koreksi AI Jawaban Mahasiswa"
        open={correctionModalOpen}
        onCancel={() => setCorrectionModalOpen(false)}
        footer={null}
        width="90%"
        style={{ top: 24, maxWidth: '1200px' }}
        bodyStyle={{ padding: 0, height: '90vh', overflow: 'hidden' }}
        destroyOnClose
      >
        <CorrectionResponsePage />
      </Modal>

    </div>
  );
};

export default StudentAnswersTable;