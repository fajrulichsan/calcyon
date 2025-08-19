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
  Select,
  message,
  Row,
  Col,
} from 'antd';
import { 
  FileTextOutlined, 
  MenuOutlined, 
  SearchOutlined,
  TrophyOutlined,
  UserOutlined,
  BookOutlined,
  DownloadOutlined,
  FilterOutlined,
} from '@ant-design/icons';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { ColumnsType } from 'antd/es/table';
import * as XLSX from 'xlsx';

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;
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
  const [selectedMateri, setSelectedMateri] = useState<string>('');
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const screens = useBreakpoint();

  const isMobile = !screens.md;

  useEffect(() => {
    setLoading(true);
    fetch('/api/report')
      .then(res => res.json())
      .then(data => {
        setRawData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch report data', err);
        setLoading(false);
      });
  }, []);

  // Get unique materials for filter dropdown
  const uniqueMateri = Array.from(new Set(rawData.map(item => item.materi_name))).sort();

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

    let pivoted = Object.values(grouped);

    // Apply filters
    const searchTerm = search.toLowerCase();
    pivoted = pivoted.filter(item => {
      const matchesSearch = item.user_name.toLowerCase().includes(searchTerm) ||
                           item.materi_name.toLowerCase().includes(searchTerm);
      const matchesMateri = !selectedMateri || item.materi_name === selectedMateri;
      
      return matchesSearch && matchesMateri;
    });

    setFiltered(pivoted);
  }, [rawData, search, selectedMateri]);

  const getTotalPoints = (record: PivotedData) => {
    return (record.point_1 || 0) + (record.point_2 || 0) + (record.point_3 || 0) + (record.point_4 || 0);
  };

  const getPointColor = (point: number = 0) => {
    if (point >= 80) return '#52c41a';
    if (point >= 60) return '#faad14';
    return '#ff4d4f';
  };

  const exportToExcel = () => {
    try {
      // Prepare data for Excel export
      const excelData = filtered.map((record, index) => ({
        'No': index + 1,
        'User ID': record.user_id,
        'Nama User': record.user_name,
        'Materi': record.materi_name,
        'Jawaban Soal 1': record.soal_1?.message || 'Tidak dijawab',
        'Poin Soal 1': record.point_1 || 0,
        'Jawaban Soal 2': record.soal_2?.message || 'Tidak dijawab',
        'Poin Soal 2': record.point_2 || 0,
        'Jawaban Soal 3': record.soal_3?.message || 'Tidak dijawab',
        'Poin Soal 3': record.point_3 || 0,
        'Jawaban Soal 4': record.soal_4?.message || 'Tidak dijawab',
        'Poin Soal 4': record.point_4 || 0,
        'Total Poin': getTotalPoints(record),
        'Status': getTotalPoints(record) >= 80 ? 'Excellent' : 
                 getTotalPoints(record) >= 60 ? 'Good' : 'Needs Improvement'
      }));

      // Create workbook and worksheet
      const wb = XLSX.utils.book_new();
      const ws = XLSX.utils.json_to_sheet(excelData);

      // Set column widths
      const colWidths = [
        { wch: 5 },   // No
        { wch: 10 },  // User ID
        { wch: 20 },  // Nama User
        { wch: 25 },  // Materi
        { wch: 40 },  // Jawaban Soal 1
        { wch: 12 },  // Poin Soal 1
        { wch: 40 },  // Jawaban Soal 2
        { wch: 12 },  // Poin Soal 2
        { wch: 40 },  // Jawaban Soal 3
        { wch: 12 },  // Poin Soal 3
        { wch: 40 },  // Jawaban Soal 4
        { wch: 12 },  // Poin Soal 4
        { wch: 12 },  // Total Poin
        { wch: 18 },  // Status
      ];
      ws['!cols'] = colWidths;

      // Add worksheet to workbook
      XLSX.utils.book_append_sheet(wb, ws, 'Laporan Latihan');

      // Generate filename with timestamp
      const now = new Date();
      const timestamp = now.toISOString().slice(0, 19).replace(/[:-]/g, '').replace('T', '_');
      const filename = `laporan_latihan_${timestamp}.xlsx`;

      // Save file
      XLSX.writeFile(wb, filename);
      
      message.success('File Excel berhasil diunduh!');
    } catch (error) {
      console.error('Error exporting to Excel:', error);
      message.error('Gagal mengekspor ke Excel');
    }
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedMateri('');
    message.info('Filter telah dibersihkan');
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
            <Space direction="vertical" style={{ width: '100%' }} size="large">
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
              
              {/* Filter and Export Section */}
              <Row gutter={[16, 16]} align="middle">
                <Col xs={24} sm={12} md={8}>
                  <Search
                    placeholder="🔍 Cari user atau materi..."
                    allowClear
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    size={isMobile ? 'middle' : 'large'}
                    prefix={<SearchOutlined />}
                  />
                </Col>
                
                <Col xs={24} sm={12} md={6}>
                  <Select
                    placeholder="Filter by Materi"
                    allowClear
                    value={selectedMateri || undefined}
                    onChange={setSelectedMateri}
                    style={{ width: '100%' }}
                    size={isMobile ? 'middle' : 'large'}
                    suffixIcon={<FilterOutlined />}
                  >
                    {uniqueMateri.map(materi => (
                      <Option key={materi} value={materi}>
                        {materi}
                      </Option>
                    ))}
                  </Select>
                </Col>
                
                <Col xs={24} sm={24} md={10}>
                  <Space wrap>
                    <Button
                      type="primary"
                      icon={<DownloadOutlined />}
                      onClick={exportToExcel}
                      size={isMobile ? 'middle' : 'large'}
                      disabled={filtered.length === 0}
                    >
                      Export Excel
                    </Button>
                    
                    <Button
                      onClick={clearFilters}
                      size={isMobile ? 'middle' : 'large'}
                      disabled={!search && !selectedMateri}
                    >
                      Clear Filters
                    </Button>
                  </Space>
                </Col>
              </Row>
              
              <Text type="secondary">
                Menampilkan {filtered.length} dari {rawData.length} data latihan
                {selectedMateri && ` • Filter: ${selectedMateri}`}
                {search && ` • Pencarian: "${search}"`}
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
                loading={loading}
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