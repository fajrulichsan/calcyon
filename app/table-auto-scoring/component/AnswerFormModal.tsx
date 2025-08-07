import React from 'react';
import { Modal, Form, Input, Select, Row, Col, Upload, Button, Space } from 'antd';
import { BookOutlined, UserOutlined, UploadOutlined } from '@ant-design/icons';

const { Option } = Select;
const { TextArea } = Input;

interface AnswerFormModalProps {
  visible: boolean;
  loading: boolean;
  uploading: boolean;
  form: any;
  editingRecord: any;
  fileList: any[];
  uploadProps: any;
  onCancel: () => void;
  onFinish: (values: any) => void;
  setUploadedImageUrls: (v: any) => void;
  setFileList: (v: any) => void;
}

const AnswerFormModal: React.FC<AnswerFormModalProps> = ({
  visible,
  loading,
  uploading,
  form,
  editingRecord,
  fileList,
  uploadProps,
  onCancel,
  onFinish,
  setUploadedImageUrls,
  setFileList,
}) => (
  <Modal
    title={
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <BookOutlined style={{ color: '#1890ff' }} />
        {editingRecord ? 'Edit Jawaban Siswa' : 'Tambah Jawaban Siswa'}
      </div>
    }
    open={visible}
    onCancel={() => {
      onCancel();
      form.resetFields();
      setUploadedImageUrls([]);
      setFileList([]);
    }}
    footer={null}
    width={700}
    centered
  >
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      style={{ marginTop: 24 }}
    >
      <Row gutter={24}>
        <Col xs={24} md={24}>
          <Form.Item
            name="nama"
            label="Nama Siswa"
            rules={[{ required: true, message: 'Nama siswa wajib diisi!' }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Masukkan nama siswa"
              size="large"
            />
          </Form.Item>
        </Col>
      </Row>
        <Form.Item
        name="images"
        label="Upload Gambar Jawaban (Multiple)"
        extra="Upload hingga 10 gambar jawaban siswa (max 5MB per file, format: JPG, PNG)"
        >
        <Upload 
        {...uploadProps}
        accept="image/*"
        >
            {fileList.length >= 10 ? null : (
            <div>
                <UploadOutlined style={{ fontSize: 16, color: uploading ? '#1890ff' : '#666' }} />
                <div style={{ marginTop: 8, color: uploading ? '#1890ff' : '#666' }}>
                {uploading ? 'Uploading...' : `Upload Gambar (${fileList.length}/10)`}
                </div>
            </div>
            )}
        </Upload>
        </Form.Item>

      <Form.Item style={{ textAlign: 'right', marginTop: 32, marginBottom: 0 }}>
        <Space>
          <Button
            onClick={() => {
              onCancel();
              form.resetFields();
              setUploadedImageUrls([]);
              setFileList([]);
            }}
          >
            Batal
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading || uploading}
            size="large"
            disabled={uploading}
          >
            {uploading ? 'Uploading...' : editingRecord ? 'Update' : 'Simpan'}
          </Button>
        </Space>
      </Form.Item>
    </Form>
  </Modal>
);

export default AnswerFormModal;
