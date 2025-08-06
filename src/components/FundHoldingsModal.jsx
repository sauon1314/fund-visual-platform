import { Modal, Table } from 'antd';
import ReactECharts from 'echarts-for-react';

const FundHoldingsModal = ({ open, fund, onClose }) => {
  if (!fund) return null;
  const columns = [
    { title: '股票名称', dataIndex: 'name', key: 'name' },
    { title: '持仓比例', dataIndex: 'ratio', key: 'ratio', render: v => v + '%' },
    { title: '今日曲线', dataIndex: 'todayCurve', key: 'todayCurve', render: (curve) => <ReactECharts style={{height:40, width:120}} option={{xAxis:{type:'category',show:false},yAxis:{show:false},series:[{data:curve,type:'line',smooth:true,symbol:'none'}],grid:{left:0,right:0,top:0,bottom:0}}} /> },
  ];
  return (
    <Modal open={open} title={`基金：${fund.name} 持仓股票`} onCancel={onClose} footer={null} width={600}>
      <Table columns={columns} dataSource={fund.holdings} rowKey="name" pagination={false} />
    </Modal>
  );
};

export default FundHoldingsModal;