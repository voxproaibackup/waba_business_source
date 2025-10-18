import * as React from "react";
import { Table, Button, Input, Space } from "antd";
import { DownloadOutlined, SearchOutlined } from "@ant-design/icons";
import * as XLSX from 'xlsx';

export default function CustomExportTable({
  columns,
  rows,
  page_Size,
  page_Height,
}) {
  const [paginationModel, setPaginationModel] = React.useState({
    pageSize: page_Size || 10,
    current: 1,
  });
  const [defaultHeight, setDefaultHeight] = React.useState(
    page_Height ? page_Height : "45vh"
  );
  const [tableRows, setTableRows] = React.useState(rows ? rows : []);
  const [tableColumns, setTableColumns] = React.useState(
    columns ? columns : []
  );
  const [searchText, setSearchText] = React.useState("");

  // Export to Excel function
  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(tableRows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Data");
    XLSX.writeFile(wb, `Data-Export-${Date.now()}.xlsx`);
  };

  // Convert MUI columns to Ant Design format
  const antColumns = tableColumns.map((column) => ({
    title: column.headerName || column.field,
    dataIndex: column.field,
    key: column.field,
    width: column.minWidth || 100,
    align: 'center',
    render: column.renderCell ? (text, record) => column.renderCell({ value: text, row: record }) : undefined,
    filteredValue: searchText ? [searchText] : null,
    onFilter: (value, record) => {
      const cellValue = record[column.field];
      return cellValue ? cellValue.toString().toLowerCase().includes(value.toLowerCase()) : false;
    },
  }));

  // Add search functionality
  const filteredData = searchText
    ? tableRows.filter(row =>
        Object.values(row).some(val =>
          val ? val.toString().toLowerCase().includes(searchText.toLowerCase()) : false
        )
      )
    : tableRows;

  // Ensure data has key property
  const dataSource = filteredData.map((row, index) => ({
    ...row,
    key: row.id || index,
  }));

  return (
    <div
      style={{
        height: defaultHeight,
        width: "100%",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Toolbar with search and export */}
      <div style={{
        padding: "16px",
        borderBottom: "1px solid #f0f0f0",
        backgroundColor: "#edede9",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <Input
          placeholder="Quick filter..."
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 300 }}
          allowClear
        />
        <Button
          type="primary"
          icon={<DownloadOutlined />}
          onClick={exportToExcel}
        >
          Export
        </Button>
      </div>

      {/* Table */}
      <Table
        columns={antColumns}
        dataSource={dataSource}
        pagination={{
          current: paginationModel.current,
          pageSize: paginationModel.pageSize,
          showSizeChanger: true,
          pageSizeOptions: ['5', '10', '25', '50'],
          showQuickJumper: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
          onChange: (page, pageSize) => {
            setPaginationModel({ current: page, pageSize });
          },
        }}
        size="small"
        scroll={{ y: "calc(100% - 120px)" }}
        style={{
          flex: 1,
          "& .ant-table-thead > tr > th": {
            fontSize: "0.900rem",
            fontWeight: "bold",
            backgroundColor: "#edede9",
          },
          "& .ant-table-tbody > tr > td": {
            fontSize: "0.770rem",
          },
        }}
      />
    </div>
  );
}