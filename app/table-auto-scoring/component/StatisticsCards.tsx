import { Card, Statistic, Row, Col } from 'antd';
import { UserOutlined, TrophyOutlined, BookOutlined } from '@ant-design/icons';

interface StatisticsProps {
  stats: {
    totalStudents: number;
    averageScore: number;
    highestScore: number;
    totalClasses: number;
  };
}

export default function StatisticsCards({ stats }: StatisticsProps) {
  return (
    <Row gutter={16} style={{ marginBottom: 24 }}>
      <Col xs={24} sm={12} md={6}>
        <Card>
          <Statistic
            title="Total Siswa"
            value={stats.totalStudents}
            prefix={<UserOutlined style={{ color: '#1890ff' }} />}
            valueStyle={{ color: '#1890ff' }}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} md={6}>
        <Card>
          <Statistic
            title="Rata-rata Nilai"
            value={stats.averageScore}
            suffix="/100"
            prefix={<TrophyOutlined style={{ color: '#52c41a' }} />}
            valueStyle={{ color: '#52c41a' }}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} md={6}>
        <Card>
          <Statistic
            title="Nilai Tertinggi"
            value={stats.highestScore}
            suffix="/100"
            prefix={<TrophyOutlined style={{ color: '#faad14' }} />}
            valueStyle={{ color: '#faad14' }}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} md={6}>
        <Card>
          <Statistic
            title="Total Kelas"
            value={stats.totalClasses}
            prefix={<BookOutlined style={{ color: '#722ed1' }} />}
            valueStyle={{ color: '#722ed1' }}
          />
        </Card>
      </Col>
    </Row>
  );
}
