import { useEffect, useState } from 'react';
import { Button, Layout, Typography, Space, Spin, Row, Col } from 'antd';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CrownOutlined, ShareAltOutlined, QqOutlined } from '@ant-design/icons';
import './Result.css';

const { Title, Paragraph, Text } = Typography;
const { Content } = Layout;

const ResultPage = () => {
  const [result, setResult] = useState(null);
  const [rankList, setRankList] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const savedResult = localStorage.getItem('scoreResult');
    if (!savedResult) {
      navigate('/');
      return;
    }
    setResult(JSON.parse(savedResult));

    const fetchRankList = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/rank');
        setRankList(response.data);
      } catch (error) {
        console.error('获取排名榜单失败:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRankList();
  }, [navigate]);

  if (loading || !result) {
    return (
      <Layout className="result-layout">
        <Content className="result-content loading-container">
          <Spin size="large" />
          <Text className="loading-text">正在生成您的专属学术报告...</Text>
        </Content>
      </Layout>
    );
  }


  const getRankSuffix = (rank) => {
    if (rank % 10 === 1 && rank % 100 !== 11) return 'st';
    if (rank % 10 === 2 && rank % 100 !== 12) return 'nd';
    if (rank % 10 === 3 && rank % 100 !== 13) return 'rd';
    return 'th';
  };

  return (
    <Layout className="result-layout">
      <Content className="result-content">
        <Title level={2} className="main-title">您的学术竞争力分析报告</Title>

        <Row gutter={[32, 32]} align="middle" className="hero-section">
          <Col xs={24} md={12} className="total-score-container">
            <Paragraph className="score-label">综合得分</Paragraph>
            <div className="score-value">{result.total}</div>
          </Col>
          <Col xs={24} md={12} className="rank-container">
            <Paragraph className="rank-label">当前排名</Paragraph>
            <div className="rank-value">
              {result.rank}
              <span className="rank-suffix">{getRankSuffix(result.rank)}</span>
              <span className="rank-total"> / {rankList.length}</span>
            </div>
          </Col>
        </Row>


        <div className="card-container rank-list-card">
          <Title level={4} className="card-title"><CrownOutlined /> 荣誉榜单</Title>
          <div className="rank-list-corridor">
            {rankList.map((item, index) => (
              <div 
                key={item.id} 
                className={`rank-item ${item.id === result.id ? 'user' : ''} ${index < 3 ? `top-${index + 1}` : ''}`}>
                <div className="rank-position">
                  {index < 3 ? ['🥇', '🥈', '🥉'][index] : item.rank}
                </div>
                <div className="rank-name">{item.name}{item.id === result.id && ' (您)'}</div>
                <div className="rank-score">{item.total}</div>
              </div>
            ))}
          </div>
        </div>

        <Space size={24} className="action-buttons">
          <Button 
            type="primary" 
            size="large"
            icon={<ShareAltOutlined />}
            onClick={() => {
              const shareUrl = window.location.origin;
              navigator.clipboard.writeText(shareUrl).then(() => {
                alert('分享链接已复制到剪贴板，快去和研友一较高下！');
              });
            }}
          >
            分享战绩
          </Button>
          <Button 
            size="large"
            icon={<QqOutlined />}
            onClick={() => window.open('https://qm.qq.com/q/Eauea0PrBQ', '_blank')}
            className="qq-button"
          >
            加入官方QQ群
          </Button>
        </Space>

      </Content>
    </Layout>
  );
};

export default ResultPage;
