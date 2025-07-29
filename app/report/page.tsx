'use client';

import {
  Layout,
  Menu,
  Table,
  Typography,
  Image,
  Input,
  Space,
  Card,
  Badge,
  Button,
  Drawer,
  Grid,
  Divider,
} from 'antd';
import { 
  FileTextOutlined, 
  MenuOutlined, 
  SearchOutlined,
  TrophyOutlined,
  UserOutlined,
  BookOutlined,
} from '@ant-design/icons';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { ColumnsType } from 'antd/es/table';

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;
const { Search } = Input;
const { useBreakpoint } = Grid;

interface UserAnswer {
  message: string;
  image?: string[];
}

interface RawExerciseData {
  id: number;
  user_id: number;
  user_name: string;
  materi_name: string;
  no: number;
  point: number;
  user_answer: UserAnswer;
}

interface PivotedData {
  user_id: number;
  user_name: string;
  materi_name: string;
  soal_1?: UserAnswer;
  point_1?: number;
  soal_2?: UserAnswer;
  point_2?: number;
  soal_3?: UserAnswer;
  point_3?: number;
  soal_4?: UserAnswer;
  point_4?: number;
}

const ReportPage = () => {
  const [rawData, setRawData] = useState<RawExerciseData[]>([]);
  const [filtered, setFiltered] = useState<PivotedData[]>([]);
  const [search, setSearch] = useState('');
  const [drawerVisible, setDrawerVisible] = useState(false);
  const screens = useBreakpoint();

  const isMobile = !screens.md;

  useEffect(() => {
    fetch('/api/report')
      .then(res => res.json())
      .then(setRawData)
      .catch(err => console.error('Failed to fetch report data', err));
  }, []);

  useEffect(() => {
    // Group and pivot
    const grouped: { [key: string]: PivotedData } = {};

    rawData.forEach((item) => {
      const key = `${item.user_id}-${item.materi_name}`;
      if (!grouped[key]) {
        grouped[key] = {
          user_id: item.user_id,
          user_name: item.user_name,
          materi_name: item.materi_name,
        };
      }

      (grouped[key] as any)[`soal_${item.no}`] = item.user_answer;
      (grouped[key] as any)[`point_${item.no}`] = item.point;
    });

    const pivoted = Object.values(grouped);

    const term = search.toLowerCase();
    const filteredData = pivoted.filter(item =>
      item.user_name.toLowerCase().includes(term) ||
      item.materi_name.toLowerCase().includes(term)
    );

    setFiltered(filteredData);
  }, [rawData, search]);

  const getTotalPoints = (record: PivotedData) => {
    return (record.point_1 || 0) + (record.point_2 || 0) + (record.point_3 || 0) + (record.point_4 || 0);
  };

  const getPointColor = (point: number = 0) => {
    if (point >= 80) return '#52c41a';
    if (point >= 60) return '#faad14';
    return '#ff4d4f';
  };

  const renderJawaban = (jawaban?: UserAnswer, point?: number) => {
    if (!jawaban) return <Text type="secondary">Tidak dijawab</Text>;
    
    return (
      <div style={{ maxWidth: isMobile ? '200px' : '300px' }}>
        <div style={{ marginBottom: 8 }}>
          <Badge 
            count={point !== undefined ? point : 0}
            showZero={true}
            style={{ 
              backgroundColor: getPointColor(point),
              fontSize: '12px',
              fontWeight: 'bold'
            }} 
          />
        </div>
        <Text style={{ 
          fontSize: isMobile ? '12px' : '14px',
          display: 'block',
          marginBottom: 8,
          wordBreak: 'break-word'
        }}>
          {jawaban.message}
        </Text>
        {jawaban.image?.map((url, index) => (
          <Image
            key={index}
            src={url}
            alt={`img-${index}`}
            width={isMobile ? 60 : 80}
            height={isMobile ? 60 : 80}
            style={{ 
              marginTop: 4, 
              marginRight: 4,
              borderRadius: 6,
              objectFit: 'cover'
            }}
          />
        ))}
      </div>
    );
  };

  const renderMobileCard = (record: PivotedData) => (
    <Card
      key={`${record.user_id}-${record.materi_name}`}
      style={{
        marginBottom: 16,
        borderRadius: 12,
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}
      bodyStyle={{ padding: 16 }}
    >
      <div style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
          <UserOutlined style={{ marginRight: 8, color: '#1890ff' }} />
          <Text strong style={{ fontSize: '16px' }}>{record.user_name}</Text>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
          <BookOutlined style={{ marginRight: 8, color: '#52c41a' }} />
          <Text type="secondary">{record.materi_name}</Text>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <TrophyOutlined style={{ marginRight: 8, color: '#faad14' }} />
          <Text strong style={{ color: getPointColor(getTotalPoints(record)) }}>
            Total: {getTotalPoints(record)} poin
          </Text>
        </div>
      </div>
      
      <Divider style={{ margin: '12px 0' }} />
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {[1, 2, 3, 4].map(num => (
          <div key={num} style={{ 
            padding: 12, 
            backgroundColor: '#fafafa',
            borderRadius: 8,
            border: '1px solid #f0f0f0'
          }}>
            <Text strong style={{ fontSize: '14px', display: 'block', marginBottom: 8 }}>
              Soal {num}
            </Text>
            {renderJawaban(
              (record as any)[`soal_${num}`], 
              (record as any)[`point_${num}`]
            )}
          </div>
        ))}
      </div>
    </Card>
  );

  const columns: ColumnsType<PivotedData> = [
    {
      title: 'User Info',
      key: 'user_info',
      fixed: 'left',
      width: 200,
      render: (_: any, record: PivotedData) => (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
            <UserOutlined style={{ marginRight: 8, color: '#1890ff' }} />
            <Text strong>{record.user_name}</Text>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
            <BookOutlined style={{ marginRight: 8, color: '#52c41a' }} />
            <Text type="secondary" style={{ fontSize: '12px' }}>{record.materi_name}</Text>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <TrophyOutlined style={{ marginRight: 8, color: '#faad14' }} />
            <Text strong style={{ color: getPointColor(getTotalPoints(record)), fontSize: '12px' }}>
              Total: {getTotalPoints(record)}
            </Text>
          </div>
        </div>
      ),
    },
    {
      title: 'Soal 1',
      key: 'soal_1',
      width: 250,
      render: (_: any, record: PivotedData) => renderJawaban(record.soal_1, record.point_1),
    },
    {
      title: 'Soal 2',
      key: 'soal_2',
      width: 250,
      render: (_: any, record: PivotedData) => renderJawaban(record.soal_2, record.point_2),
    },
    {
      title: 'Soal 3',
      key: 'soal_3',
      width: 250,
      render: (_: any, record: PivotedData) => renderJawaban(record.soal_3, record.point_3),
    },
    {
      title: 'Soal 4',
      key: 'soal_4',
      width: 250,
      render: (_: any, record: PivotedData) => renderJawaban(record.soal_4, record.point_4),
    },
  ];

  const sidebarContent = (
    <Menu 
      mode="inline" 
      defaultSelectedKeys={['report']} 
      style={{ 
        height: '100%', 
        borderRight: 0,
        backgroundColor: 'transparent'
      }}
    >
      <Menu.Item 
        key="report" 
        icon={<FileTextOutlined />}
        style={{
          borderRadius: 8,
          margin: '8px 12px',
          backgroundColor: '#e6f7ff',
          border: '1px solid #91d5ff'
        }}
      >
        <Link href="/report">Laporan Latihan</Link>
      </Menu.Item>
    </Menu>
  );

  return (
    <Layout style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Header style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '0 20px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <Title level={4} style={{ 
          color: '#fff', 
          margin: 0,
          fontSize: isMobile ? '18px' : '24px'
        }}>
          📊 Calcyon Dashboard
        </Title>
        
        {isMobile && (
          <Button
            type="text"
            icon={<MenuOutlined />}
            onClick={() => setDrawerVisible(true)}
            style={{ color: '#fff' }}
          />
        )}
      </Header>

      <Layout>
        {!isMobile ? (
          <Sider 
            width={240} 
            style={{ 
              background: '#fff',
              boxShadow: '2px 0 8px rgba(0,0,0,0.05)',
              borderRadius: '0 12px 12px 0'
            }}
          >
            {sidebarContent}
          </Sider>
        ) : (
          <Drawer
            title="Menu"
            placement="left"
            onClose={() => setDrawerVisible(false)}
            open={drawerVisible}
            styles={{ body: { padding: 0 } }}
          >
            {sidebarContent}
          </Drawer>
        )}

        <Content style={{ 
          padding: isMobile ? 16 : 24, 
          background: '#f5f5f5',
          flex: 1 
        }}>
          <Card style={{ 
            marginBottom: 24,
            borderRadius: 12,
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Title level={3} style={{ 
                margin: 0,
                fontSize: isMobile ? '20px' : '24px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                📈 Laporan Hasil Latihan
              </Title>
              <Search
                placeholder="🔍 Cari user atau materi..."
                allowClear
                onChange={(e) => setSearch(e.target.value)}
                style={{ maxWidth: 400 }}
                size={isMobile ? 'middle' : 'large'}
                prefix={<SearchOutlined />}
              />
              <Text type="secondary">
                Menampilkan {filtered.length} dari {rawData.length} data latihan
              </Text>
            </Space>
          </Card>

          {isMobile ? (
            <div>
              {filtered.map(renderMobileCard)}
            </div>
          ) : (
            <Card style={{ 
              borderRadius: 12,
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}>
              <Table
                dataSource={filtered}
                columns={columns}
                rowKey={(record) => `${record.user_id}-${record.materi_name}`}
                bordered
                scroll={{ x: 1200 }}
                pagination={{ 
                  pageSize: 10, 
                  style: { marginTop: 16 },
                  showSizeChanger: true,
                  showQuickJumper: true,
                  showTotal: (total, range) => 
                    `${range[0]}-${range[1]} dari ${total} data`
                }}
                style={{ 
                  marginTop: 0
                }}
              />
            </Card>
          )}
        </Content>
      </Layout>
    </Layout>
  );
};

export default ReportPage;
