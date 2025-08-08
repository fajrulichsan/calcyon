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
  SearchOutlined
} from '@ant-design/icons';

import { UploadFile, UploadProps, RcFile } from 'antd/es/upload';
import CorrectionResponsePage from '../auto-scoring/page';
import { studentAnswerService } from '../../lib/crudAutoScoring'; 
import StatisticsCards from './component/StatisticsCards';
import AnswerFormModal from './component/AnswerFormModal';
import { getStudentAnswerColumns } from './component/StudentAnswerColumns';
import ImagePreviewModal from './component/ImagePreviewModal';
import { uploadToSupabase } from '../../lib/uploadToSupabase'; 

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
  soal?: string; 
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
  const [currentCorrection, setCurrentCorrection] = useState<StudentAnswer | null>(null);


  const [correctionModalOpen, setCorrectionModalOpen] = useState(false);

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
  
      const imageUrl = await uploadToSupabase(file, "calcyon", 'koreksi'); 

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
          score[key.replace('score', '')] = Number((values as any)[key]);
        }
      });
  
      // Data untuk Supabase
      const answerData = {
        nama: values.nama,
        jawaban: values.jawaban,
        imageUrls,
        score,
        submittedAt: new Date().toISOString(),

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
    setCorrectionModalOpen(true);
    setCurrentCorrection(record);
  };
  


const uploadProps: UploadProps = {
    name: 'file',
    listType: 'picture-card',
    multiple: true,
    maxCount: 4, // Allow max 10 images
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
        message.error('Maksimal 4 gambar yang dapat diupload!');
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
        bodyStyle={{ padding: 0, height: '100vh', overflow: 'hidden' }}
        destroyOnClose
      >
        <CorrectionResponsePage
          record={currentCorrection}
        />
      </Modal>

    </div>
  );
};

export default StudentAnswersTable;