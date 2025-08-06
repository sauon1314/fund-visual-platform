import { useState } from 'react';
import { Table, Button, Tag, Row, Col, Card, Statistic } from 'antd';
import FundHoldingsModal from '../components/FundHoldingsModal';
import { funds } from '../mock/data';
import '../App.css';

const FundPage = () => {
  const [selectedFund, setSelectedFund] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // 计算 summary
  const totalInput = funds.reduce((sum, f) => sum + (f.input || 0), 0);
  const totalValue = funds.reduce((sum, f) => sum + (f.amount * f.price), 0);
  const totalProfit = totalValue - totalInput;
  const fundCount = funds.length;

  const columns = [
    { title: '基金名称', dataIndex: 'name', key: 'name' },
    { title: '投资金额', dataIndex: 'input', key: 'input', render: v => `${v}` },
    { title: '持仓占比', key: 'ratio', render: (_, record) => totalInput ? ((record.input / totalInput) * 100).toFixed(2) + '%' : '--' },
    { title: '累计盈利', dataIndex: 'profit', key: 'profit', render: v => <span style={{color: v >= 0 ? 'red' : 'blue'}}>{v >= 0 ? '+' : '-'}{Math.abs(v)}</span> },
    { title: '今日预测涨跌幅', dataIndex: 'todayChange', key: 'todayChange', render: v => <Tag color={v >= 0 ? 'green' : 'red'}>{v >= 0 ? '+' : ''}{v}%</Tag> },
    { title: '操作', key: 'action', render: (_, record) => <Button type="link" onClick={() => { setSelectedFund(record); setModalOpen(true); }}>查看持仓</Button> },
  ];

  return (
    <div>
      {/* 主要财务指标 */}
      <Row gutter={24} className="summary-row">
        <Col span={8}>
          <Card className="summary-card"><Statistic className="summary-stat" title="总资产" value={totalInput} /></Card>
        </Col>
        <Col span={8}>
          <Card className="summary-card"><Statistic className="summary-stat" title="当前总市值" value={totalValue} /></Card>
        </Col>
        <Col span={8}>
          <Card className="summary-card"><Statistic className="summary-stat" title="累计盈利" value={Math.abs(totalProfit)} prefix={totalProfit >= 0 ? '+' : '-'} valueStyle={{ color: totalProfit >= 0 ? 'red' : 'blue' }} /></Card>
        </Col>
      </Row>

      {/* 基金数量信息 - 单独一行显示 */}
      <Row gutter={24} style={{ marginBottom: 24 }}>
        <Col span={24}>
          <Card className="summary-card" style={{ background: '#f0f2f5' }}>
            <Statistic 
              className="summary-stat"
              title="基金组合数量"
              value={fundCount}
              prefix={<span style={{ fontSize: 20, marginRight: 8 }}>📊</span>}
              valueStyle={{ fontSize: 24, color: '#1890ff' }}
            />
          </Card>
        </Col>
      </Row>
      <Table columns={columns} dataSource={funds} rowKey="id" pagination={false} />
      <FundHoldingsModal open={modalOpen} fund={selectedFund} onClose={() => setModalOpen(false)} />
    </div>
  );
};

export default FundPage;