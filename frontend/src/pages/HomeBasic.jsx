import React from 'react';

const HomeBasic = () => {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#4A90E2', 
      padding: '60px 24px', 
      display: 'flex', 
      justifyContent: 'center' 
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        width: '100%' 
      }}>
        <div style={{ 
          width: '100%', 
          borderRadius: 12, 
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)', 
          border: 'none', 
          padding: '32px', 
          backgroundColor: 'white' 
        }}>
          <h1 style={{ 
            color: '#165DFF', 
            textAlign: 'center', 
            marginBottom: '20px' 
          }}>
            高能所内部成绩摸底系统
          </h1>
          <p style={{ 
            textAlign: 'center', 
            margin: '20px 0' 
          }}>
            这是一个不使用Ant Design的基本页面
          </p>
          <button style={{ 
            display: 'block', 
            margin: '0 auto', 
            padding: '10px 20px', 
            backgroundColor: '#FF7D00', 
            color: 'white', 
            border: 'none', 
            borderRadius: 24, 
            cursor: 'pointer' 
          }}>
            测试按钮
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeBasic;