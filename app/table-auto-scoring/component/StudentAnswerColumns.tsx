import React from 'react';
import { Tag, Tooltip, Button, Space, Avatar, Popconfirm, Image, Typography } from 'antd';
import { UserOutlined, CheckCircleOutlined, EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { ColumnsType } from 'antd/es/table';

const { Text } = Typography;

interface StudentAnswer {
  id: number;
  nama: string;
  kelas: string;
  jawaban: string;
  imageUrls: string[];
  score: number;
  submittedAt: string;
  subject: string;
}

interface ScoreTag {
  color: 'success' | 'warning' | 'processing' | 'error';
  text: string;
}

// --- Function: getScoreColor & getScoreTag, boleh dipindah juga ke sini ---
const getScoreColor = (score: number) => {
  if (score >= 90) return '#52c41a';
  if (score >= 80) return '#faad14';
  if (score >= 70) return '#fa8c16';
  return '#f5222d';
};
const getScoreTag = (score: number): ScoreTag => {
  if (score >= 90) return { color: 'success', text: 'Excellent' };
  if (score >= 80) return { color: 'warning', text: 'Good' };
  if (score >= 70) return { color: 'processing', text: 'Fair' };
  return { color: 'error', text: 'Need Improvement' };
};

type Props = {
  setPreviewImages: (images: string[]) => void;
  setPreviewIndex: (idx: number) => void;
  setPreviewVisible: (v: boolean) => void;
  handleEdit: (record: StudentAnswer) => void;
  handleDelete: (id: number) => void;
  handleCorrection: (record: StudentAnswer) => void;
};

export function getStudentAnswerColumns({
  setPreviewImages,
  setPreviewIndex,
  setPreviewVisible,
  handleEdit,
  handleDelete,
  handleCorrection
}: Props): ColumnsType<StudentAnswer> {
  return [
    {
      title: '#',
      key: 'index',
      width: 50,
      render: (_: any, __: any, index: number) => (
        <Text strong style={{ color: '#1890ff' }}>
          {index + 1}
        </Text>
      ),
    },
    {
      title: 'Siswa',
      key: 'student',
      width: 200,
      render: (_: any, record: StudentAnswer) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Avatar size={40} icon={<UserOutlined />} style={{ backgroundColor: '#1890ff' }} />
          <div>
            <div style={{ fontWeight: 600, color: '#262626' }}>
              {record.nama}
            </div>
            <div style={{ fontSize: 12, color: '#8c8c8c' }}>
              Kelas {record.kelas}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Jawaban',
      dataIndex: 'jawaban',
      key: 'jawaban',
      width: 250,
      render: (text: string) => (
        <Tooltip title={text}>
          <Text ellipsis style={{ maxWidth: 230, display: 'block' }}>
            {text}
          </Text>
        </Tooltip>
      ),
    },
    {
      title: 'Gambar',
      key: 'images',
      width: 150,
      render: (_: any, record: StudentAnswer) => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {record.imageUrls.slice(0, 3).map((url, index) => (
            <Image
              key={index}
              width={45}
              height={45}
              src={url}
              style={{
                objectFit: 'cover',
                borderRadius: 6,
                border: '2px solid #f0f0f0',
              }}
              preview={false}
              onClick={() => {
                setPreviewImages(record.imageUrls);
                setPreviewIndex(index);
                setPreviewVisible(true);
              }}
            />
          ))}
          {record.imageUrls.length > 3 && (
            <div
              style={{
                width: 45,
                height: 45,
                borderRadius: 6,
                border: '2px solid #f0f0f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#f5f5f5',
                fontSize: 12,
                fontWeight: 'bold',
                color: '#666',
                cursor: 'pointer',
              }}
              onClick={() => {
                setPreviewImages(record.imageUrls);
                setPreviewIndex(3);
                setPreviewVisible(true);
              }}
            >
              +{record.imageUrls.length - 3}
            </div>
          )}
        </div>
      ),
    },
    {
      title: 'Score',
      dataIndex: 'score',
      width: 100,
      render: (score) => typeof score === 'object' ? JSON.stringify(score) : score
    },    
    {
      title: 'Waktu Submit',
      dataIndex: 'submittedAt',
      key: 'submittedAt',
      width: 150,
      render: (time: string) => (
        <div style={{ fontSize: 12 }}>
          <div>{time.split(' ')[0]}</div>
          <div style={{ color: '#8c8c8c' }}>{time.split(' ')[1]}</div>
        </div>
      ),
    },
    {
      title: 'Aksi',
      key: 'action',
      width: 150,
      fixed: 'right',
      render: (_: any, record: StudentAnswer) => (
        <Space>
          <Tooltip title="Lihat Detail">
            <Button
              type="text"
              icon={<EyeOutlined />}
              onClick={() => {
                setPreviewImages(record.imageUrls);
                setPreviewIndex(0);
                setPreviewVisible(true);
              }}
              style={{ color: '#1890ff' }}
            />
          </Tooltip>
          <Tooltip title="Edit">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
              style={{ color: '#faad14' }}
            />
          </Tooltip>
          <Tooltip title="Hapus">
            <Popconfirm
              title="Hapus Data"
              description="Yakin ingin menghapus jawaban ini?"
              onConfirm={() => handleDelete(record.id)}
              okText="Ya"
              cancelText="Tidak"
            >
              <Button type="text" icon={<DeleteOutlined />} style={{ color: '#ff4d4f' }} />
            </Popconfirm>
          </Tooltip>
          <Tooltip title="Koreksi AI">
            <Button
              type="text"
              icon={<CheckCircleOutlined />}
              style={{ color: '#52c41a' }}
              onClick={() => handleCorrection(record)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];
}
