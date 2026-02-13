import React from 'react';
import { Tooltip, Button, Space, Avatar, Popconfirm, Image, Typography } from 'antd';
import { UserOutlined, CheckCircleOutlined, EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';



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
  soal: string;
}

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
    ...['Soal 1', 'Soal 2', 'Soal 3', 'Soal 4'].map((label, idx) => ({
      title: label,
      key: `soal${idx + 1}`,
      width: 100,
      render: (_: any, record: StudentAnswer) => {
        const url = record.imageUrls?.[idx];
    
        return (
          <div className='flex flex-col items-center justify-center'>
            {url ? (
              <>
                <Image
                  src={url}
                  width={45}
                  height={45}
                  style={{
                    objectFit: 'cover',
                    borderRadius: 6,
                    border: '2px solid #f0f0f0',
                    cursor: 'pointer'
                  }}
                  preview={false}
                  onClick={() => {
                    setPreviewImages(record.imageUrls);
                    setPreviewIndex(idx);
                    setPreviewVisible(true);
                  }}
                />
                 <div style={{ marginTop: 4 }}>
                  <Tooltip title={`Koreksi Soal ${idx + 1}`}>
                    <Button
                      shape="circle"
                      icon={<CheckCircleOutlined />}
                      size="small"
                      onClick={() =>
                        handleCorrection(
                          {
                            ...record,
                            imageUrls: [url],
                            soal: `${idx + 1}`,
                          },
                        )
                      }
                      style={{
                        color: '#52c41a',
                        borderColor: '#52c41a'
                      }}
                    />
                  </Tooltip>
                </div>
              </>
            ) : (
              <div
                style={{
                  width: 45,
                  height: 45,
                  backgroundColor: '#fafafa',
                  borderRadius: 6,
                  border: '1px dashed #ccc',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  color: '#999'
                }}
              >
                N/A
              </div>
            )}
          </div>
        );
      }
    })),    
    {
      title: 'Score',
      dataIndex: 'score',
      width: 100,
      render: (score : any) => typeof score === 'object' ? JSON.stringify(score.averageScore) : score.averageScore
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
          {/* <Tooltip title="Koreksi AI">
            <Button
              type="text"
              icon={<CheckCircleOutlined />} // pakai ikon AI/koreksi
              onClick={() =>
                record.imageUrls.forEach(() => {
                  handleCorrection({
                    ...record,
                  });
                })
              }
              style={{ color: '#52c41a' }}
            />
          </Tooltip> */}
        </Space>
      ),
    },
  ];
}
