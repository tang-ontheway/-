import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Typography } from 'antd';
import './MajorSelection.css';

const { Title } = Typography;

const majors = [
  { code: '070202', name: '粒子物理与原子核物理' },
  { code: '070205', name: '凝聚态物理' },
  { code: '070207', name: '光学' },
  { code: '070301', name: '无机化学' },
  { code: '0703Z2', name: '生物无机化学' },
  { code: '081203', name: '计算机应用技术' },
  { code: '082703', name: '核技术及应用' },
  { code: '085401', name: '新一代电子信息技术（含量子技术等）' },
  { code: '085403', name: '集成电路工程' },
  { code: '085404', name: '计算机技术' },
  { code: '085500', name: '机械' },
];

const MajorSelection = () => {
  const navigate = useNavigate();
  const [selectedMajor, setSelectedMajor] = useState(null);

  const handleMajorSelect = (major) => {
    setSelectedMajor(major);
  };

  const handleStart = () => {
    if (selectedMajor) {
      console.log('Selected Major:', selectedMajor);
      navigate('/homenew');
    }
  };

  return (
    <div className="major-selection-container">
      <div className="major-selection-content">
        <Title level={2} className="major-selection-title">
          选择您的报考专业
        </Title>
        <div className="major-grid">
          {majors.map((major) => (
            <div
              key={major.code}
              className={`major-card-item ${selectedMajor?.code === major.code ? 'selected' : ''}`}
              onClick={() => handleMajorSelect(major)}
            >
              <div className="major-code">{major.code}</div>
              <div className="major-name">{major.name}</div>
            </div>
          ))}
        </div>
        <Button
          type="primary"
          className="start-button"
          onClick={handleStart}
          disabled={!selectedMajor}
        >
          开始登记
        </Button>
      </div>
    </div>
  );
};

export default MajorSelection;