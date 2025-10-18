import styled from "styled-components";
import { Input, Select, DatePicker, Radio, Modal, Dropdown, Menu } from "antd";

const CustomModal = styled(Modal)`
  .ant-modal-content {
    padding: 0 !important;
  }
  .ant-modal-footer {
    padding: 16px !important;
  }
`;

const StyledDropdown = styled(Dropdown)`
  .ant-dropdown-menu {
    background: #fff;
    border-radius: 8px;
    box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
    min-width: 120px;
  }
  .ant-dropdown-menu-item {
    font-size: 14px;
    padding: 8px 16px;
    &:hover {
      background: #f0f0f0;
      border-radius: 6px;
    }
  }
`;

const StyledSelect = styled(Select)`
  width: 100px;
  .ant-select-selector {
    background: #f8f9fa !important;
    border: 1px solid #ddd !important;
    border-radius: 6px !important;
    padding: 5px 12px !important;
    font-size: 14px !important;
    color: #333 !important;
    transition: all 0.3s ease-in-out;
  }
  &:hover .ant-select-selector {
    border-color: #1890ff !important;
  }
`;

const VerticalPaginationWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background-color: #fff !important;
  border-radius: 20px;
  .ant-pagination-item {
    display: block;
    width: 100%;
    text-align: center;
    background-color: #fff;
  }

  .ant-pagination-prev,
  .ant-pagination-next {
    width: 100%;
    text-align: center;
  }

  .ant-pagination-options {
    display: none;
    background-color: #fff;
  }
`;

const StyledMenu = styled(Menu)`
  padding: 10px !important;
  width: 250px !important;
  border-radius: 15px !important;
  background-color: #ffffff !important ;
`;

const StyledMenuItem = styled(Menu.Item)`
  padding: 12px !important;
  transition: background-color 0.2s ease-in-out;

  &:hover {
    background-color: #dee2e6 !important;
  }

  &.ant-menu-item-selected {
    background-color: #dee2e6 !important;
  }
`;

const StyledInput = styled(Input)`
  border-radius: 20px;
  padding: 10px;
  border: 1px solid #ccc;
  &:focus {
    border-color: #1890ff;
    box-shadow: 0 0 5px rgba(24, 144, 255, 0.5);
  }
`;

const StyledTextArea = styled(Input.TextArea)`
  border-radius: 20px;
  padding: 10px;
  border: 1px solid #ccc;
  &:focus {
    border-color: #1890ff;
    box-shadow: 0 0 5px rgba(24, 144, 255, 0.5);
  }
`;

const StyledDatePicker = styled(DatePicker)`
  border-radius: 20px;
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  &:focus {
    border-color: #1890ff;
    box-shadow: 0 0 5px rgba(24, 144, 255, 0.5);
  }
`;

const CustomRadio = styled(Radio)`
  .ant-radio-inner {
    width: 20px;
    height: 20px;
    border-color: #f1f3f5;
    background-color: #f1f3f5;
  }

  .ant-radio-checked .ant-radio-inner {
    background-color: #1971c2;
    border-color: #1971c2;
  }

  .ant-radio-checked::after {
    border: 2px solid #1971c2;
  }

  //   .ant-radio:hover .ant-radio-inner,
  //   .ant-radio-input:focus + .ant-radio-inner {
  //     border-color: #f8f9fa !important;
  //     box-shadow: none !important;
  //   }
`;

const StyledContainer = styled.div`
  display: flex;
  gap: 16px;
  padding: 20px;
`;

const NodeCard = styled.div`
  background-color: #fff;
  border-radius: 20px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  width: 180px;
  height: 160px;
  padding: 20px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
  }
`;

const IconWrapper = styled.div`
  background: #ffe8cc;
  padding: 16px;
  border-radius: 50%;
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Title = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #868e96;
  text-align: center;
`;

const toolbarStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  alignItems: "center",
  justifyContent: "flex-start",
  padding: "12px 15px",
  background: "#fff",
  boxShadow: "0px 2px 20px rgba(0,0,0,0.4)",
  position: "absolute",
  top: 12,
  left: "5%",
  transform: "translateX(-50%)",
  zIndex: 10,
  borderRadius: "12px",
};

export {
  toolbarStyle,
  CustomModal,
  StyledDropdown,
  StyledSelect,
  VerticalPaginationWrapper,
  StyledMenu,
  StyledMenuItem,
  StyledInput,
  StyledDatePicker,
  StyledTextArea,
  CustomRadio,
  StyledContainer,
  NodeCard,
  IconWrapper,
  Title,
};
