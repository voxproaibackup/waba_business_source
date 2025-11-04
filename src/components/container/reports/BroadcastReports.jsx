import React from 'react';
import { Card, Typography } from 'antd';
import BroadcastSummaryTable from '../broadCast_History/BroadcastSummaryTable';

const { Title } = Typography;

const BroadcastReports = () => {
  return (
    <div style={{ padding: '24px' }}>
      <Card bordered={false}>
        <Title level={2} style={{ marginBottom: '24px' }}>
          📊 Broadcast Reports
        </Title>
        <BroadcastSummaryTable />
      </Card>
    </div>
  );
};

export default BroadcastReports;
