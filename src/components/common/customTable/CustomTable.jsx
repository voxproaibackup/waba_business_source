import * as React from "react";
import { Table, Input, Button, Space } from "antd";
import { SearchOutlined, FilterOutlined } from "@ant-design/icons";

export default function CustomTable({ columns, rows }) {
  const [searchText, setSearchText] = React.useState("");
  const [searchedColumn, setSearchedColumn] = React.useState("");

  // Convert MUI columns to Ant Design format
  const dynamicColumns = columns.map((col) => ({
    title: col.headerName || col.field,
    dataIndex: col.field,
    key: col.field,
    width: col.width,
    render: col.renderCell ? (text, record) => col.renderCell({ value: text, row: record }) : undefined,
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
      <div style={{ padding: 8 }}>
        <Input
          placeholder={`Search ${col.headerName || col.field}`}
          value={selectedKeys[0]}
          onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
          onPressEnter={() => confirm()}
          style={{ marginBottom: 8, display: 'block' }}
        />
        <Space>
          <Button
            type="primary"
            onClick={() => confirm()}
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90 }}
          >
            Search
          </Button>
          <Button onClick={() => clearFilters()} size="small" style={{ width: 90 }}>
            Reset
          </Button>
        </Space>
      </div>
    ),
    filterIcon: (filtered) => (
      <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />
    ),
    onFilter: (value, record) =>
      record[col.field]
        ? record[col.field].toString().toLowerCase().includes(value.toLowerCase())
        : false,
  }));

  // Ensure rows have key property for Ant Design
  const dataSource = rows.map((row, index) => ({
    ...row,
    key: row.id || index,
  }));

  return (
    <div style={{ height: "410px", width: "100%" }}>
      <Table
        columns={dynamicColumns}
        dataSource={dataSource}
        pagination={{
          pageSize: 5,
          showSizeChanger: true,
          pageSizeOptions: ['5', '10', '25'],
          showQuickJumper: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
        }}
        scroll={{ y: 300 }}
        size="middle"
        bordered
        style={{
          "& .ant-table-thead > tr > th": {
            fontWeight: "bold",
          },
        }}
      />
    </div>
  );
}
