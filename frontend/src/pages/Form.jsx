import { useState } from 'react';
import { Button, Form, Input, Card, Layout, Typography, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const { Title } = Typography;
const { Content } = Layout;

const FormPage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // 实时计算总分
  const calculateTotal = (values) => {
    const { subject1 = 0, subject2 = 0, subject3 = 0, subject4 = 0 } = values;
    return parseInt(subject1) + parseInt(subject2) + parseInt(subject3) + parseInt(subject4);
  };

  // 提交表单
  const onFinish = async (values) => {
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8000/api/score', values);
      // 保存结果到localStorage，用于结果页面显示
      localStorage.setItem('scoreResult', JSON.stringify(response.data));
      message.success('提交成功！');
      navigate('/result');
    } catch (error) {
      console.error('提交失败:', error);
      message.error('提交失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout style={{ minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
      <Content style={{ padding: '50px 24px' }}>
        <Card
          style={{
            maxWidth: 600,
            margin: '0 auto',
            borderRadius: 16,
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
          }}
        >
          <Title level={3} style={{ textAlign: 'center', marginBottom: 32, color: '#1890ff' }}>
            成绩登记
          </Title>

          <Form
            form={form}
            onFinish={onFinish}
            layout="vertical"
            initialValues={{ subject1: 0, subject2: 0, subject3: 0, subject4: 0 }}
          >
            <Form.Item
              name="name"
              label="姓名/昵称"
              rules={[{ required: true, message: '请输入姓名或昵称' }]}
            >
              <Input placeholder="请输入姓名或昵称（可匿名，如'3号考生'）" />
            </Form.Item>

            <Form.Item
              name="subject1"
              label="科目1分数"
              rules={[
                { required: true, message: '请输入科目1分数' },
                { pattern: /^\d+$/, message: '请输入数字' },
                { min: 0, max: 150, message: '分数范围0-150' }
              ]}
            >
              <Input type="number" min={0} max={150} placeholder="0-150" />
            </Form.Item>

            <Form.Item
              name="subject2"
              label="科目2分数"
              rules={[
                { required: true, message: '请输入科目2分数' },
                { pattern: /^\d+$/, message: '请输入数字' },
                { min: 0, max: 150, message: '分数范围0-150' }
              ]}
            >
              <Input type="number" min={0} max={150} placeholder="0-150" />
            </Form.Item>

            <Form.Item
              name="subject3"
              label="科目3分数"
              rules={[
                { required: true, message: '请输入科目3分数' },
                { pattern: /^\d+$/, message: '请输入数字' },
                { min: 0, max: 150, message: '分数范围0-150' }
              ]}
            >
              <Input type="number" min={0} max={150} placeholder="0-150" />
            </Form.Item>

            <Form.Item
              name="subject4"
              label="科目4分数"
              rules={[
                { required: true, message: '请输入科目4分数' },
                { pattern: /^\d+$/, message: '请输入数字' },
                { min: 0, max: 150, message: '分数范围0-150' }
              ]}
            >
              <Input type="number" min={0} max={150} placeholder="0-150" />
            </Form.Item>

            <Form.Item label="总分" style={{ fontWeight: 'bold', fontSize: 16 }}>
              <Input
                type="text"
                value={calculateTotal(form.getFieldsValue())}
                readOnly
                style={{ backgroundColor: '#f5f5f5' }}
              />
            </Form.Item>

            <Form.Item style={{ textAlign: 'center', marginTop: 32 }}>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={loading}
                style={{ padding: '0 60px', fontSize: 16 }}
              >
                提交查询排名
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Content>
    </Layout>
  );
};

export default FormPage;
