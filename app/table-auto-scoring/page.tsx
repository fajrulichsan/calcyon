'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Table, Button, Form, Input, Card, Typography, Badge, Modal } from 'antd';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';
import type { UploadFile } from 'antd/es/upload';

import CorrectionResponsePage from '../auto-scoring/page'; // tetap pakai komponenmu
import StatisticsCards from './component/StatisticsCards';
import AnswerFormModal from './component/AnswerFormModal';
import { getStudentAnswerColumns } from './component/StudentAnswerColumns';
import ImagePreviewModal from './component/ImagePreviewModal';

import { handleExportExcel } from './utils/exportExcel';
import { loadAnswers } from './utils/loadAnswers';
import { computeStats } from './utils/computeStats';
import { filterAnswers } from './utils/filterAnswers';
import { customUpload } from './utils/customUpload';
import { createUploadProps } from './utils/createUploadProps';
import { handleSubmit as submitUtil } from './utils/handleSubmit';
import { handleDelete as deleteUtil } from './utils/handleDelete';

import type { StudentAnswer, FormValues } from './utils/types';

const { Title, Text } = Typography;

const StudentAnswersTable: React.FC = () => {
  const [data, setData] = useState<StudentAnswer[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState<StudentAnswer | null>(null);

  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImages, setPreviewImages] = useState<string[]>([]);
  const [previewIndex, setPreviewIndex] = useState(0);

  const [form] = Form.useForm<FormValues>();
  const [searchText, setSearchText] = useState('');
  const [selectedClass, setSelectedClass] = useState(''); // kalau mau dipakai nanti
  const [uploadedImageUrls, setUploadedImageUrls] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [currentCorrection, setCurrentCorrection] = useState<StudentAnswer | null>(null);
  const [correctionModalOpen, setCorrectionModalOpen] = useState(false);

  const refresh = async () => setData(await loadAnswers());
  useEffect(() => { refresh(); }, []);

  const filteredData = useMemo(
    () => filterAnswers(data, searchText, selectedClass),
    [data, searchText, selectedClass]
  );

  const stats = useMemo(() => computeStats(data), [data]);

  const onEdit = (record: StudentAnswer) => {
    setEditingRecord(record);
    form.setFieldsValue({
      nama: record.nama,
      kelas: record.kelas,
      jawaban: record.jawaban,
      score: record.score,
      subject: record.subject,
    });
    const existing: UploadFile[] = (record.imageUrls || []).map((url, i) => ({
      uid: `existing-${i}`, name: `image-${i + 1}`, status: 'done', url, thumbUrl: url
    }));
    setFileList(existing);
    setUploadedImageUrls(record.imageUrls || []);
    setModalVisible(true);
  };

  const onFinish = (values: FormValues) =>
    submitUtil({
      values,
      editingRecord,
      fileList,
      afterSave: async () => {
        await refresh();
        setModalVisible(false);
        form.resetFields();
        setEditingRecord(null);
        setUploadedImageUrls([]);
        setFileList([]);
      },
      setLoading,
    });

  const onDelete = (id: number) => deleteUtil(id, refresh, setLoading);

  const onCorrection = (record: StudentAnswer) => {
    setCorrectionModalOpen(true);
    setCurrentCorrection(record);
  };

  const uploadProps = createUploadProps(
    fileList,
    setFileList,
    setUploadedImageUrls,
    (file) => customUpload(file, setUploading),
    { maxCount: 4, maxMB: 5 }
  );

  const columns = getStudentAnswerColumns({
    setPreviewImages,
    setPreviewIndex,
    setPreviewVisible,
    handleEdit: onEdit,
    handleDelete: onDelete,
    handleCorrection: onCorrection,
  });

  return (
    <div style={{ padding: 24, background: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ marginBottom: 24 }}>
        <Title level={2} style={{ margin: 0, color: '#1890ff' }}>
          📚 Dashboard Jawaban Siswa
        </Title>
        <Text type="secondary">Kelola dan pantau semua jawaban siswa dengan mudah</Text>
      </div>

      <StatisticsCards stats={stats} />

      <Card style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.1)', borderRadius: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Input
              placeholder="Cari nama siswa"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: 280 }}
            />
          </div>

          <div className="space-x-5">
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setModalVisible(true)}
              size="large"
              style={{ borderRadius: 8 }}
            >
              Tambah Jawaban
            </Button>

            <Button type="dashed" onClick={() => handleExportExcel()} size="large">
              Export Skor
            </Button>
          </div>
        </div>

        <Badge.Ribbon text={`${filteredData.length} Jawaban`} color="blue">
          <Table<StudentAnswer>
            columns={columns}
            dataSource={filteredData}
            rowKey="id"
            loading={loading}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => `${range[0]}-${range[1]} dari ${total} jawaban`,
            }}
            scroll={{ x: 1200 }}
            style={{ borderRadius: 8, overflow: 'hidden' }}
          />
        </Badge.Ribbon>
      </Card>

      <div className="w-full flex justify-center">

        <p className="text-xs text-gray-500 mt-2">
          © {new Date().getFullYear()} Lussy Midani Rizki. All rights reserved.
        </p>
      </div>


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
        onFinish={onFinish}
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
        {/* <CorrectionResponsePage
          record={currentCorrection}
          onClose={() => { setCorrectionModalOpen(false); refresh(); }}
          
        /> */}
         <CorrectionResponsePage
          answerUrl={currentCorrection?.imageUrls[0]} soalIndex={currentCorrection?.soal}
        />
      </Modal>
    </div>
  );
};

export default StudentAnswersTable;
