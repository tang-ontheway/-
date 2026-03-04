import { useState } from 'react';
import { Button, Form, Input, Card, Layout, Typography, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './HomeNew.css';

const { Title } = Typography;
const { Content } = Layout;

const HomeNew = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // 实时计算总分
  const calculateTotal = (values) => {
    const { politics = 0, english = 0, pro_course_1 = 0, pro_course_2 = 0 } = values;
    return parseInt(politics) + parseInt(english) + parseInt(pro_course_1) + parseInt(pro_course_2);
  };

  // 提交表单
  const onFinish = async (values) => {
    setLoading(true);

    const submissionData = {
      ...values,
      politics: parseInt(values.politics, 10),
      english: parseInt(values.english, 10),
      pro_course_1: parseInt(values.pro_course_1, 10),
      pro_course_2: parseInt(values.pro_course_2, 10),
    };

    console.log('Submitting values:', submissionData); // Log the exact values being submitted
    try {
      const response = await axios.post('http://localhost:8000/api/score', submissionData);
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
    <Layout className="layout-container">
      <Content className="content-container">
        <Card className="form-card">
          <Title level={2} className="form-title">
            成绩登记
          </Title>

          <Form
            form={form}
            onFinish={onFinish}
            layout="vertical"
            initialValues={{ politics: 0, english: 0, pro_course_1: 0, pro_course_2: 0 }}
            onValuesChange={() => form.setFieldsValue({ total: calculateTotal(form.getFieldsValue()) })}
          >
            <Form.Item
              name="name"
              label="姓名/昵称"
              rules={[{ required: true, message: '请输入姓名或昵称' }]}
            >
              <Input placeholder="请输入姓名或昵称（可匿名，如'3号考生'）" />
            </Form.Item>

            <Form.Item
              name="politics"
              label="政治"
              rules={[
                { required: true, message: '请输入政治分数' },
                { pattern: /^\d+$/, message: '请输入数字' },
                { min: 0, max: 100, message: '分数范围0-100' }
              ]}
            >
              <Input type="number" min={0} max={100} placeholder="0-100" />
            </Form.Item>

            <Form.Item
              name="english"
              label="英语"
              rules={[
                { required: true, message: '请输入英语分数' },
                { pattern: /^\d+$/, message: '请输入数字' },
                { min: 0, max: 100, message: '分数范围0-100' }
              ]}
            >
              <Input type="number" min={0} max={100} placeholder="0-100" />
            </Form.Item>

            <Form.Item
              name="pro_course_1"
              label="专业课1"
              rules={[
                { required: true, message: '请输入专业课1分数' },
                { pattern: /^\d+$/, message: '请输入数字' },
                { min: 0, max: 150, message: '分数范围0-150' }
              ]}
            >
              <Input type="number" min={0} max={150} placeholder="0-150" />
            </Form.Item>

            <Form.Item
              name="pro_course_2"
              label="专业课2"
              rules={[
                { required: true, message: '请输入专业课2分数' },
                { pattern: /^\d+$/, message: '请输入数字' },
                { min: 0, max: 150, message: '分数范围0-150' }
              ]}
            >
              <Input type="number" min={0} max={150} placeholder="0-150" />
            </Form.Item>

            <div className="total-score-container">
              <span className="total-score-label">总分:</span>
              <span className="total-score-value">{calculateTotal(form.getFieldsValue())}</span>
            </div>

            <Form.Item style={{ textAlign: 'center', marginTop: 32 }}>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={loading}
                className="submit-button"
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

export default HomeNew;