import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FormBasic = () => {
  const [name, setName] = useState('');
  const [subject1, setSubject1] = useState(0);
  const [subject2, setSubject2] = useState(0);
  const [subject3, setSubject3] = useState(0);
  const [subject4, setSubject4] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // 计算总分
  const calculateTotal = () => {
    return parseInt(subject1) + parseInt(subject2) + parseInt(subject3) + parseInt(subject4);
  };

  // 提交表单
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // 模拟提交
    setTimeout(() => {
      setLoading(false);
      alert('提交成功！');
      navigate('/result');
    }, 1000);
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f0f2f5', 
      padding: '50px 24px' 
    }}>
      <div style={{
        maxWidth: 600,
        margin: '0 auto',
        backgroundColor: 'white',
        borderRadius: 16,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
        padding: '32px'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: 32, color: '#1890ff' }}>
          成绩登记
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: '500' }}>
              姓名/昵称
            </label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              placeholder="请输入姓名或昵称（可匿名，如'3号考生'）"
              style={{ 
                width: '100%', 
                padding: '8px 12px', 
                borderRadius: 4, 
                border: '1px solid #d9d9d9' 
              }}
              required
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: '500' }}>
              科目1分数
            </label>
            <input 
              type="number" 
              value={subject1} 
              onChange={(e) => setSubject1(e.target.value)}
              min={0} 
              max={150} 
              placeholder="0-150"
              style={{ 
                width: '100%', 
                padding: '8px 12px', 
                borderRadius: 4, 
                border: '1px solid #d9d9d9' 
              }}
              required
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: '500' }}>
              科目2分数
            </label>
            <input 
              type="number" 
              value={subject2} 
              onChange={(e) => setSubject2(e.target.value)}
              min={0} 
              max={150} 
              placeholder="0-150"
              style={{ 
                width: '100%', 
                padding: '8px 12px', 
                borderRadius: 4, 
                border: '1px solid #d9d9d9' 
              }}
              required
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: '500' }}>
              科目3分数
            </label>
            <input 
              type="number" 
              value={subject3} 
              onChange={(e) => setSubject3(e.target.value)}
              min={0} 
              max={150} 
              placeholder="0-150"
              style={{ 
                width: '100%', 
                padding: '8px 12px', 
                borderRadius: 4, 
                border: '1px solid #d9d9d9' 
              }}
              required
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: '500' }}>
              科目4分数
            </label>
            <input 
              type="number" 
              value={subject4} 
              onChange={(e) => setSubject4(e.target.value)}
              min={0} 
              max={150} 
              placeholder="0-150"
              style={{ 
                width: '100%', 
                padding: '8px 12px', 
                borderRadius: 4, 
                border: '1px solid #d9d9d9' 
              }}
              required
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold', fontSize: 16 }}>
              总分
            </label>
            <input 
              type="text" 
              value={calculateTotal()}
              readOnly
              style={{ 
                width: '100%', 
                padding: '8px 12px', 
                borderRadius: 4, 
                border: '1px solid #d9d9d9',
                backgroundColor: '#f5f5f5' 
              }}
            />
          </div>

          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '10px 60px',
                fontSize: 16,
                backgroundColor: '#1890ff',
                color: 'white',
                border: 'none',
                borderRadius: 4,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? '提交中...' : '提交查询排名'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormBasic;