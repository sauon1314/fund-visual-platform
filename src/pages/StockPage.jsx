import { Table, Tag } from 'antd';
import { stocks } from '../mock/data';
import ReactECharts from 'echarts-for-react';

const StockPage = () => {
  const columns = [
    { title: '股票名称', dataIndex: 'name', key: 'name' },
    { title: '所属基金', dataIndex: 'funds', key: 'funds', render: arr => arr.join(', ') },
    { title: '今日预测涨跌幅', dataIndex: 'todayChange', key: 'todayChange', render: v => <Tag color={v >= 0 ? 'green' : 'red'}>{v >= 0 ? '+' : ''}{v}%</Tag> },
    { title: '今日曲线', dataIndex: 'todayCurve', key: 'todayCurve', render: (curve) => <ReactECharts style={{height:40, width:120}} option={{xAxis:{type:'category',show:false},yAxis:{show:false},series:[{data:curve,type:'line',smooth:true,symbol:'none'}],grid:{left:0,right:0,top:0,bottom:0}}} /> },
  ];
  return <Table columns={columns} dataSource={stocks} rowKey="id" pagination={false} />;
};

export default StockPage;