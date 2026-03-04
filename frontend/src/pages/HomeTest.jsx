import React from 'react';
import { Button, Card, Typography, Layout } from 'antd';

const { Title, Text } = Typography;
const { Content } = Layout;

const HomeTest = () => {
  return (
    <Layout style={{ minHeight: '100vh', backgroundColor: '#4A90E2' }}>
      <Content style={{ padding: '60px 24px', display: 'flex', justifyContent: 'center' }}>
        <div style={{ maxWidth: '1200px', width: '100%' }}>
          <Card style={{
            width: '100%',
            borderRadius: 12,
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
            border: 'none',
            padding: '32px',
            backgroundColor: 'white'
          }}>
            <Title level={2} style={{ color: '#165DFF', textAlign: 'center' }}>
              高能所内部成绩摸底系统
            </Title>
            <Text style={{ display: 'block', textAlign: 'center', margin: '20px 0' }}>
              这是一个测试页面，验证Ant Design是否能正常工作
            </Text>
            <Button 
              type="primary" 
              style={{ display: 'block', margin: '0 auto' }}
            >
              测试按钮
            </Button>
          </Card>
        </div>
      </Content>
    </Layout>
  );
};

export default HomeTest;