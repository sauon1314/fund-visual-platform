import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import { FundOutlined, StockOutlined, FireOutlined } from '@ant-design/icons';
import FundPage from './pages/FundPage';
import StockPage from './pages/StockPage';
import HotSectorPage from './pages/HotSectorPage';
import './App.css';

const { Header, Content } = Layout;

const items = [
  { label: <Link to="/">我的基金</Link>, key: '/', icon: <FundOutlined /> },
  { label: <Link to="/stocks">股票</Link>, key: '/stocks', icon: <StockOutlined /> },
  { label: <Link to="/hot">热点板块</Link>, key: '/hot', icon: <FireOutlined /> },
];

function AppMenu() {
  const location = useLocation();
  return (
    <Menu
      theme="dark"
      mode="horizontal"
      selectedKeys={[location.pathname === '/' ? '/' : location.pathname]}
      items={items}
    />
  );
}

function App() {
  return (
    <Router>
      <Layout style={{ minHeight: '100vh' }}>
        <Header>
          <div className="logo" style={{ float: 'left', color: '#fff', fontWeight: 'bold', fontSize: 20, marginRight: 32 }}>基金可视化平台</div>
          <AppMenu />
        </Header>
        <Content style={{ padding: 24 }}>
          <Routes>
            <Route path="/" element={<FundPage />} />
            <Route path="/stocks" element={<StockPage />} />
            <Route path="/hot" element={<HotSectorPage />} />
          </Routes>
        </Content>
      </Layout>
    </Router>
  );
}

export default App;
