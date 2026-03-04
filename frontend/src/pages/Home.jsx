import { useEffect, useState } from 'react';
import { Button, Typography, Space, Card, Layout, Row, Col, Divider, message, Tag } from 'antd';
import { Link } from 'react-router-dom';
import { FileTextOutlined, BarChartOutlined, TeamOutlined } from '@ant-design/icons';

// 抽离通用样式，提升可维护性
const styles = {
  layout: { minHeight: '100vh', backgroundColor: '#4A90E2' },
  content: { padding: '60px 24px', display: 'flex', justifyContent: 'center' },
  container: { maxWidth: '1200px', width: '100%' },
  card: {
    width: '100%',
    borderRadius: 12,
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
    border: 'none',
    padding: '32px',
    backgroundColor: 'white'
  },
  primaryButton: {
    padding: '0 64px',
    fontSize: '20px',
    height: '56px',
    borderRadius: 28,
    backgroundColor: '#FF7D00',
    boxShadow: '0 4px 12px rgba(255, 125, 0, 0.3)'
  },
  secondaryButton: {
    padding: '0 64px',
    fontSize: '18px',
    height: '48px',
    borderRadius: 24,
    border: '1px solid #FF7D00',
    backgroundColor: 'white',
    color: '#FF7D00'
  },
  statsCard: {
    marginBottom: 56,
    textAlign: 'center',
    padding: '32px',
    backgroundColor: '#FFF7E6',
    borderRadius: 12,
    borderLeft: '4px solid #FF7D00'
  },
  guideStepIcon: {
    width: '56px',
    height: '56px',
    borderRadius: '12px',
    backgroundColor: '#F0F5FF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto'
  },
  announcementCard: {
    backgroundColor: '#F6FFED',
    padding: '20px',
    borderRadius: 12,
    border: '1px solid #B7EB8F'
  },
  headerBanner: {
    textAlign: 'center',
    marginBottom: 40,
    backgroundImage: 'url(https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=golden%20ribbon%20and%20clouds%20on%20blue%20background&image_size=landscape_16_9)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    padding: '40px',
    borderRadius: 12,
    color: 'white'
  },
  rankCard: {
    backgroundColor: '#F9F9F9',
    padding: '24px',
    borderRadius: 12,
    marginTop: 32
  },
  rankHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16
  },
  rankTable: {
    width: '100%',
    borderCollapse: 'collapse'
  },
  rankTableRow: {
    borderBottom: '1px solid #E8E8E8'
  },
  rankTableCell: {
    padding: '12px',
    textAlign: 'center'
  },
  rankTableHeader: {
    padding: '12px',
    textAlign: 'center',
    backgroundColor: '#F0F0F0',
    fontWeight: 'bold'
  },
  quickButton: {
    margin: '8px 0',
    width: '100%',
    height: '48px',
    borderRadius: 24,
    fontSize: '16px',
    fontWeight: '500'
  }
};

const { Title, Text } = Typography;
const { Content } = Layout;

// 抽离指南步骤组件，减少冗余
const GuideStep = ({ icon, title, desc }) => (
  <Row gutter={[16, 24]}>
    <Col span={6}>
      <div style={styles.guideStepIcon}>
        {icon}
      </div>
    </Col>
    <Col span={18}>
      <Text style={{ fontSize: '16px', fontWeight: '500', color: '#1D2129' }}>{title}</Text>
      <Text style={{ display: 'block', marginTop: 4, color: '#86909C' }}>{desc}</Text>
    </Col>
  </Row>
);

const Home = () => {
  const [totalCount, setTotalCount] = useState(0);
  const [groupBtnLoading, setGroupBtnLoading] = useState(false);

  // 获取参与总人数
  const fetchStats = async () => {
    try {
      // 暂时注释API调用，避免可能的错误
      // const response = await axios.get('http://localhost:8000/api/stats');
      // setTotalCount(response.data.total_count);
      setTotalCount(123); // 模拟数据
    } catch (error) {
      console.error('获取统计数据失败:', error);
      message.error('获取统计数据失败，请稍后重试'); // 给用户反馈
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchStats();
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // 加入交流群按钮点击事件（带加载反馈）
  const handleJoinGroup = () => {
    setGroupBtnLoading(true);
    try {
      window.open('https://qm.qq.com/q/xxx', '_blank');
      setTimeout(() => {
        setGroupBtnLoading(false);
        message.success('已为你打开交流群页面');
      }, 1000);
    } catch {
      setGroupBtnLoading(false);
      message.error('打开交流群失败，请手动复制链接访问');
    }
  };

  // 模拟排名数据
  const rankData = [
    { rank: 1, name: '张三', total: 407, subject1: 77, subject2: 69, subject3: 132, subject4: 130 },
    { rank: 2, name: '李四', total: 402, subject1: 71, subject2: 69, subject3: 132, subject4: 130 },
    { rank: 3, name: '王五', total: 400, subject1: 75, subject2: 69, subject3: 124, subject4: 132 },
    { rank: 4, name: '赵六', total: 393, subject1: 69, subject2: 70, subject3: 126, subject4: 128 }
  ];

  return (
    <Layout style={styles.layout}>
      <Content style={styles.content}>
        <div style={styles.container}>
          <Card style={styles.card}>
            {/* 头部横幅 */}
            <div style={styles.headerBanner}>
              <Title level={1} style={{ color: '#FFD700', marginBottom: 8, fontWeight: 'bold', fontSize: '48px' }}>
                2026 排行榜
              </Title>
              <Title level={3} style={{ color: 'white', marginBottom: 16 }}>
                找研友 找同学
              </Title>
              <Title level={4} style={{ color: 'white' }}>
                全国硕士研究生招生考试-初试
              </Title>
            </div>

            {/* 快速操作按钮 */}
            <div style={{ marginBottom: 32 }}>
              <Button 
                style={{ ...styles.quickButton, backgroundColor: '#FFD700', color: '#333' }}
                onClick={handleJoinGroup}
                loading={groupBtnLoading}
              >
                2027 研智交流群
              </Button>
              <Button 
                style={{ ...styles.quickButton, backgroundColor: '#FF7D00', color: 'white' }}
                href="/form"
                target="_self"
              >
                2026 AI 调剂系统
              </Button>
            </div>

            {/* 核心操作区 */}
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <Title 
                level={2} 
                style={{ 
                  color: '#165DFF', 
                  marginBottom: 8, 
                  fontWeight: 'bold', 
                  fontSize: '32px'
                }}
              >
                高能所内部成绩摸底系统
              </Title>
              <Title 
                level={5} 
                style={{ 
                  color: '#86909C', 
                  marginBottom: 32, 
                  fontSize: '16px'
                }}
              >
                知彼知己，百战不殆 —— 早看排名，上岸更稳
              </Title>

              <div style={styles.statsCard}>
                <Text style={{ fontSize: '24px', color: '#FF7D00', fontWeight: 'bold' }}>
                  🔥 高能所已有 <strong>{totalCount}</strong> 位同学参与排名
                </Text>
                {totalCount === 0 && (
                  <Text style={{ display: 'block', marginTop: 12, color: '#FF7D00', fontSize: '16px' }}>
                    目前 0 人参与，你将是第 1 位，抢占先机！
                  </Text>
                )}
              </div>

              <Space size={24} style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', marginBottom: 32 }}>
                <Button 
                  type="primary" 
                  size="large" 
                  style={styles.primaryButton}
                  href="/form"
                  target="_self"
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#E66A00';
                    e.target.style.boxShadow = '0 6px 16px rgba(255, 125, 0, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = '#FF7D00';
                    e.target.style.boxShadow = '0 4px 12px rgba(255, 125, 0, 0.3)';
                  }}
                >
                  登记成绩查询排名
                </Button>
                <Button 
                  size="large" 
                  style={styles.secondaryButton}
                  loading={groupBtnLoading}
                  onClick={handleJoinGroup}
                  onMouseEnter={(e) => {
                    e.target.style.borderColor = '#E66A00';
                    e.target.style.color = '#E66A00';
                    e.target.style.backgroundColor = '#FFF7E6';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.borderColor = '#FF7D00';
                    e.target.style.color = '#FF7D00';
                    e.target.style.backgroundColor = 'white';
                  }}
                >
                  加入官方交流群
                </Button>
              </Space>
            </div>

            {/* 排名卡片 */}
            <div style={styles.rankCard}>
              <div style={styles.rankHeader}>
                <Title level={4} style={{ color: '#1D2129', margin: 0, fontSize: '18px' }}>
                  初试分数排名统计
                </Title>
                <Text style={{ color: '#86909C' }}>您当前的排名：3/100</Text>
              </div>
              
              <table style={styles.rankTable}>
                <thead>
                  <tr>
                    <th style={styles.rankTableHeader}>排名</th>
                    <th style={styles.rankTableHeader}>姓名</th>
                    <th style={styles.rankTableHeader}>总分</th>
                    <th style={styles.rankTableHeader}>科目1</th>
                    <th style={styles.rankTableHeader}>科目2</th>
                    <th style={styles.rankTableHeader}>科目3</th>
                    <th style={styles.rankTableHeader}>科目4</th>
                  </tr>
                </thead>
                <tbody>
                  {rankData.map((item, index) => (
                    <tr key={index} style={styles.rankTableRow}>
                      <td style={styles.rankTableCell}>
                        {item.rank === 1 && <span style={{ color: '#FFD700', fontWeight: 'bold' }}>{item.rank}</span>}
                        {item.rank === 2 && <span style={{ color: '#C0C0C0', fontWeight: 'bold' }}>{item.rank}</span>}
                        {item.rank === 3 && <span style={{ color: '#CD7F32', fontWeight: 'bold' }}>{item.rank}</span>}
                        {item.rank > 3 && item.rank}
                      </td>
                      <td style={styles.rankTableCell}>{item.name}</td>
                      <td style={styles.rankTableCell}>{item.total}</td>
                      <td style={styles.rankTableCell}>{item.subject1}</td>
                      <td style={styles.rankTableCell}>{item.subject2}</td>
                      <td style={styles.rankTableCell}>{item.subject3}</td>
                      <td style={styles.rankTableCell}>{item.subject4}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 系统使用指南 */}
            <div style={{ marginTop: 40 }}>
              <Title 
                level={4} 
                style={{ color: '#1D2129', marginBottom: 24, fontWeight: '600', fontSize: '20px' }}
              >
                系统使用指南
              </Title>
              
              <div style={{ marginBottom: 32 }}>
                <GuideStep 
                  icon={<FileTextOutlined style={{ fontSize: '24px', color: '#165DFF' }} />}
                  title="登记成绩"
                  desc="输入各科分数，系统自动计算总分"
                />
                <GuideStep 
                  icon={<BarChartOutlined style={{ fontSize: '24px', color: '#165DFF' }} />}
                  title="查看排名"
                  desc="实时获取您在所有考生中的排名"
                />
                <GuideStep 
                  icon={<TeamOutlined style={{ fontSize: '24px', color: '#165DFF' }} />}
                  title="加入交流群"
                  desc="与其他考生交流，获取更多信息"
                />
              </div>

              <Divider style={{ margin: '32px 0' }} />

              <Title 
                level={5} 
                style={{ color: '#1D2129', marginBottom: 16, fontWeight: '600', fontSize: '18px' }}
              >
                最新公告 <Tag color="success" size="small" style={{ marginLeft: 8 }}>新</Tag>
              </Title>
              <div style={styles.announcementCard}>
                <Text style={{ color: '#00B42A', fontWeight: '500' }}>系统公告</Text>
                <Text style={{ display: 'block', marginTop: 8, color: '#1D2129' }}>
                  登记截止时间：2026 年 3 月 20 日
                </Text>
                <Text style={{ display: 'block', marginTop: 4, color: '#1D2129' }}>
                  排名每小时更新，数据仅作参考
                </Text>
                <Text style={{ display: 'block', marginTop: 8, color: '#86909C' }}>
                  最终录取结果以官方通知为准
                </Text>
              </div>
            </div>
          </Card>
        </div>
      </Content>
    </Layout>
  );
};

export default Home;