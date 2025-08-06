import { Table, Button, Tag } from 'antd';
import { hotSectors } from '../mock/data';

const HotSectorPage = () => {
  const columns = [
    { title: '板块名称', dataIndex: 'name', key: 'name' },
    { title: '今日涨跌幅', dataIndex: 'todayChange', key: 'todayChange', render: v => <Tag color={v >= 0 ? 'green' : 'red'}>{v >= 0 ? '+' : ''}{v}%</Tag> },
    { title: '相关股票', dataIndex: 'stocks', key: 'stocks', render: arr => arr.join(', ') },
    { title: '操作', key: 'action', render: () => <Button type="primary" size="small">加入自选</Button> },
  ];
  return <Table columns={columns} dataSource={hotSectors} rowKey="id" pagination={false} />;
};

export default HotSectorPage;