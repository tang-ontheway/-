import React from 'react';
import { Button, Typography, Card, Layout } from 'antd';

const { Title, Text } = Typography;
const { Content } = Layout;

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
  }
};

const HomeSimple = () => {
  return (
    <Layout style={styles.layout}>
      <Content style={styles.content}>
        <div style={styles.container}>
          <Card style={styles.card}>
            <Title level={2} style={{ color: '#165DFF', textAlign: 'center' }}>
              高能所内部成绩摸底系统
            </Title>
            <Text style={{ display: 'block', textAlign: 'center', margin: '20px 0' }}>
              测试页面，验证Home组件是否能正常渲染
            </Text>
            <Button type="primary" style={{ display: 'block', margin: '0 auto' }}>
              测试按钮
            </Button>
          </Card>
        </div>
      </Content>
    </Layout>
  );
};

export default HomeSimple;