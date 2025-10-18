import React, { useState } from "react";
import { Table, Button, Flex, Spin, Checkbox } from "antd";
import PropTypes from "prop-types";
import { createStyles } from "antd-style";
import { saveAs } from "file-saver";
import { CloudDownloadOutlined } from "@ant-design/icons";
import * as XLSX from "xlsx";
import { StyledLoginButton, GlobalGreenCheckbox } from "../styles/GlobalStyles";

const useStyle = createStyles(({ css, token }) => {
  const { antCls } = token;
  return {
    customTable: css`
      ${antCls}-table {
        ${antCls}-table-container {
          ${antCls}-table-body,
          ${antCls}-table-content {
            scrollbar-width: thin;
            scrollbar-color: #eaeaea transparent;
            scrollbar-gutter: stable;
          }
        }
      }

      ${antCls}-table-thead > tr > th {
        background: linear-gradient(
          135deg,
          #f8fafc 0%,
          #e2e8f0 100%
        ) !important;
        border: none !important;
        font-weight: 600 !important;
        color: #374151 !important;
        padding: 16px !important;
      }

      ${antCls}-table-tbody > tr > td {
        padding: 16px !important;
        border: none !important;
        border-bottom: 1px solid #f1f5f9 !important;
      }

      ${antCls}-table-tbody > tr:last-child > td {
        border-bottom: none !important;
      }
    `,
  };
});
const UniversalTable = ({
  columns,
  dataSource,
  rowKey,
  pagination,
  loading,
  onTableChange,
  rowSelection,
  onDownload,
  name,
  excel,
}) => {
  const { styles } = useStyle();
  const [isDownloading, setIsDownloading] = useState(false);
  const totalRecords = pagination?.total || dataSource?.length || 0;
  const threshold = 5;
  const pageSizeOptions = [5, 10, 25, 50, 100].filter(
    (size) => size <= totalRecords
  );
  const mergedPagination = {
    ...pagination,
    ...(totalRecords > threshold && {
      pageSizeOptions: pageSizeOptions.map((size) => size.toString()),
      showSizeChanger: true,
    }),
  };

  const defaultCheckedList = columns.map((item) => item.key);

  const options = columns.map(({ key, title }) => ({
    label: title,
    value: key,
  }));

  const [checkedList, setCheckedList] = useState(defaultCheckedList);

  const newColumns = columns.map((item) => ({
    ...item,
    hidden: !checkedList.includes(item.key),
  }));

  const handleDownload = () => {
    setIsDownloading(true);
    if (onDownload) {
      onDownload(dataSource);
      setIsDownloading(false);
    } else {
      const wsData = [
        columns.map((col) => col.title),
        ...dataSource.map((row) =>
          columns.map((col) => row[col.dataIndex] || "")
        ),
      ];
      const ws = XLSX.utils.aoa_to_sheet(wsData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
      const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const blob = new Blob([wbout], { type: "application/octet-stream" });
      setTimeout(() => {
        const filename = name ? `${name}.xlsx` : "table.xlsx";
        saveAs(blob, filename);
        setIsDownloading(false);
      }, 1000);
    }
  };

  return (
    <>
      {excel && (
        <>
          <Flex justify="end">
            <StyledLoginButton
              size="small"
              disabled={dataSource?.length === 0 || isDownloading}
              icon={
                isDownloading ? (
                  <Spin indicator={<CloudDownloadOutlined spin />} />
                ) : (
                  <CloudDownloadOutlined />
                )
              }
              onClick={handleDownload}
              style={{
                background: " #2d654d",
                color: "#fff",
                width: "15%",
                height: 40,
              }}
            >
              Download Excel
            </StyledLoginButton>
          </Flex>
        </>
      )}
      <Checkbox.Group
        value={checkedList}
        onChange={setCheckedList}
        style={{ marginBottom: 20 }}
      >
        {options.map(({ label, value }) => (
          <GlobalGreenCheckbox
            disabled={(options?.length || 0) === 2}
            key={value}
            value={value}
          >
            {label}
          </GlobalGreenCheckbox>
        ))}
      </Checkbox.Group>
      <Table
        rowSelection={rowSelection}
        size="large"
        bordered={false}
        className={"custom-table"}
        columns={newColumns}
        dataSource={dataSource}
        rowKey={rowKey}
        pagination={mergedPagination}
        loading={loading}
        onChange={onTableChange}
        scroll={{
          x: "max-content",
          y: 55 * 5,
        }}
      />
    </>
  );
};

UniversalTable.propTypes = {
  columns: PropTypes.arrayOf(PropTypes.object).isRequired,
  dataSource: PropTypes.arrayOf(PropTypes.object).isRequired,
  rowKey: PropTypes.oneOfType([PropTypes.string, PropTypes.func]),
  pagination: PropTypes.object,
  loading: PropTypes.bool,
  onTableChange: PropTypes.func,
  rowSelection: PropTypes.object,
  onDownload: PropTypes.func,
};

UniversalTable.defaultProps = {
  pagination: null,
  bordered: false,
  loading: false,
  onTableChange: () => {},
  rowSelection: null,
  onDownload: null,
  excel: true,
};

export default UniversalTable;
