import React, { useRef, useEffect } from 'react';
import { Modal, Form, Input, Row, Col, Upload, Button, Space, message } from 'antd';
import { BookOutlined, UserOutlined, UploadOutlined } from '@ant-design/icons';
import type { RcFile, UploadFile, UploadProps } from 'antd/es/upload';

const { TextArea } = Input;

interface AnswerFormModalProps {
  visible: boolean;
  loading: boolean;
  uploading: boolean;
  form: any;
  editingRecord: any;
  fileList: UploadFile[];
  uploadProps: UploadProps;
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
  setFileList
}) => {
  const uploadRef = useRef<HTMLDivElement>(null);

  // Handler paste screenshot
  const handlePaste = (event: ClipboardEvent) => {
    const items = event.clipboardData?.items;
    if (!items) return;

    for (const item of items) {
      if (item.type.startsWith('image/')) {
        const blob = item.getAsFile();
        if (blob) {
          const fileName = `pasted-${Date.now()}.png`;
          const file = new File([blob], fileName, { type: blob.type }) as RcFile;

          // Panggil proses uploadProps.beforeUpload
          if (uploadProps.beforeUpload) {
            const res = uploadProps.beforeUpload(file, fileList);
            if (res === false) return;
          }

          // Jika tidak ada uploadProps.beforeUpload, langsung add ke fileList
          const newFile: UploadFile = {
            uid: `${Date.now()}`,
            name: fileName,
            status: 'done',
            url: URL.createObjectURL(blob),
            thumbUrl: URL.createObjectURL(blob)
          };
          setFileList(prev => [...prev, newFile]);
        }
      }
    }
  };

  useEffect(() => {
    const el = uploadRef.current;
    if (!el) return;

    const pasteHandler = (e: ClipboardEvent) => handlePaste(e);
    el.addEventListener('paste', pasteHandler as any);
    return () => {
      el.removeEventListener('paste', pasteHandler as any);
    };
  }, [uploadProps, fileList]);

  return (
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
          extra="Upload hingga 4 gambar atau paste langsung screenshot (Ctrl+V)"
        >
          <div
            ref={uploadRef}
            style={{ border: '1px dashed #d9d9d9', padding: 12, borderRadius: 4 }}
          >
            <Upload
              {...uploadProps}
              accept="image/*"
              listType="picture-card"
              fileList={fileList}
            >
              {fileList.length >= 4 ? null : (
                <div>
                  <UploadOutlined
                    style={{ fontSize: 16, color: uploading ? '#1890ff' : '#666' }}
                  />
                  <div style={{ marginTop: 8, color: uploading ? '#1890ff' : '#666' }}>
                    {uploading ? 'Uploading...' : `Upload / Paste Screenshot (${fileList.length}/4)`}
                  </div>
                </div>
              )}
            </Upload>
          </div>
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
};

export default AnswerFormModal;
