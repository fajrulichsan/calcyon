import React from 'react';
import { Modal, Space, Button } from 'antd';

interface ImagePreviewModalProps {
  visible: boolean;
  images: string[];
  index: number;
  onClose: () => void;
  setPreviewIndex: (idx: number) => void;
}

const ImagePreviewModal: React.FC<ImagePreviewModalProps> = ({
  visible,
  images,
  index,
  onClose,
  setPreviewIndex
}) => (
  <Modal
    open={visible}
    title={
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>Preview Gambar Jawaban</span>
      </div>
    }
    footer={
      images.length > 1 ? (
        <div style={{ textAlign: 'center' }}>
          <Space>
            <Button 
              onClick={() => setPreviewIndex(index > 0 ? index - 1 : images.length - 1)}
              disabled={images.length <= 1}
            >
              ←
            </Button>
            <span style={{ margin: '0 16px', color: '#666' }}>
              {index + 1} / {images.length}
            </span>
            <Button 
              onClick={() => setPreviewIndex(index < images.length - 1 ? index + 1 : 0)}
              disabled={images.length <= 1}
            >
              →
            </Button>
          </Space>
        </div>
      ) : null
    }
    onCancel={onClose}
    width={800}
    centered
    style={{ textAlign: 'center' }}
  >
    {images.length > 0 && (
      <div>
        <img
          alt={`Preview jawaban siswa ${index + 1}`}
          style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain' }}
          src={images[index]}
        />
        {images.length > 1 && (
          <div style={{ marginTop: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
              {images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  style={{
                    width: 60,
                    height: 60,
                    objectFit: 'cover',
                    borderRadius: 4,
                    border: idx === index ? '3px solid #1890ff' : '2px solid #d9d9d9',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onClick={() => setPreviewIndex(idx)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    )}
  </Modal>
);

export default ImagePreviewModal;
