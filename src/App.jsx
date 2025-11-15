import React from 'react'
import { Route, Routes, Link } from 'react-router-dom'
import Counter from './pages/counter'
import Todo from './pages/todo'
import { Space } from 'antd'
function App() {
  return (
    <div>
      <Space>
        <Link to="/">Counter</Link>
        <Link to="/about">Todo</Link>
      </Space>
      <Routes>
        <Route path="/" element={<Counter />} />
        <Route path="/about" element={<Todo />} />
      </Routes>
    </div>
  )
}
export default App