import { useState } from 'react'
import { Button, Card, Typography } from 'antd'
import './App.css'

const { Title, Text } = Typography

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ padding: '40px', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <Card style={{ maxWidth: 600, margin: '0 auto' }}>
        <Title level={2} style={{ textAlign: 'center' }}>测试Ant Design</Title>
        <Text style={{ display: 'block', textAlign: 'center', margin: '20px 0' }}>
          这是一个测试Ant Design是否能正常工作的页面
        </Text>
        <Button 
          type="primary" 
          onClick={() => setCount((count) => count + 1)}
          style={{ display: 'block', margin: '0 auto' }}
        >
          点击次数: {count}
        </Button>
      </Card>
    </div>
  )
}

export default App
