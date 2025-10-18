import styled, { keyframes, css } from "styled-components";
import {
  Button,
  Form,
  Card,
  Layout,
  Typography,
  Menu,
  Select,
  Input,
  Tabs,
  Checkbox,
  Radio,
  Tag,
  Switch,
  Cascader,
  Space,
} from "antd";
const { Search } = Input;
import PhoneInput from "react-phone-number-input";
const { Sider } = Layout;

// MUI TextField replaced with Ant Design Input - same styling preserved
const CustomShineTextField = styled(Input)`
  width: 300px;
  height: 40px;
  font-size: 0.8rem;
  border-radius: 8px;
  transition: 0.3s;
  border-color: black;

  &:hover {
    background-color: #bac8ff;
    border-color: #00b4d8;
  }

  &:focus, &.ant-input-focused {
    border-color: #00b4d8;
    box-shadow: 0 0 8px 3px rgba(0, 180, 216, 0.5);
  }
`;

// MUI TextField replaced with Ant Design Input - same styling preserved
const CustomTextField = styled(Input)`
  width: 300px;
  height: 40px;
  font-size: 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
`;

// MUI Typography replaced with Ant Design Typography - same styling preserved
const StyledTypography = styled(Typography.Text)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  fontWeight: "bold",
  fontSize: "13px",
  color: "#adb5bd",
}));

// MUI Stack replaced with Ant Design Space - same styling preserved
const LoadingContainer = styled(Space)(({ theme }) => ({
  width: "100%",
  height: "80vh",
  backgroundColor: "#f0f4f8",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  padding: "20px",
  display: "flex",
  flexDirection: "column",
}));

// MUI Typography replaced with Ant Design Typography - same styling preserved
const LoadingTypography = styled(Typography.Text)(({ theme }) => ({
  marginTop: "20px",
  fontWeight: "bold",
  color: "#333",
  fontSize: "15px",
}));

// MUI Stack replaced with Ant Design Space - same styling preserved
const CheckboxContainer = styled(Space)(({ theme }) => ({
  paddingRight: "8px",
  borderRadius: "5px",
  backgroundColor: "rgba(240, 240, 240, 0.8)",
  transition: "background-color 0.3s ease",
  "&:hover": {
    backgroundColor: "rgba(220, 220, 220, 0.8)",
  },
}));

// MUI Typography replaced with Ant Design Typography - same styling preserved
const StyledCheckTypography = styled(Typography.Text)(({ theme }) => ({
  color: "#0072ff",
  fontWeight: 600,
  fontSize: "14px",
  transition: "color 0.3s ease",
  "&:hover": {
    color: "#005bb5",
    textDecoration: "underline",
  },
}));

// MUI Checkbox replaced with Ant Design Checkbox - same styling preserved
const StyledCheckbox = styled(Checkbox)(({ theme }) => ({
  color: "#00008B",
  "&.ant-checkbox-checked .ant-checkbox-inner": {
    backgroundColor: "#00008B",
    borderColor: "#00008B",
  },
  "&:hover": {
    backgroundColor: "rgba(0, 114, 255, 0.1)",
    borderRadius: "10px",
    transition: "background-color 0.3s ease",
  },
}));

// MUI TextField replaced with Ant Design Input.TextArea - same styling preserved
const CustomTextAreaField = styled(Input.TextArea)(({ theme }) => ({
  width: "300px",
  minHeight: "80px",
  fontSize: "0.8rem",
}));

// const CustomDateTime = styled(DatePicker)`
//   width: 250px;
//   & .MuiInputBase-root {
//     height: 40px;
//     font-size: 0.8rem;
//   }
//   & .MuiInputLabel-root {
//     font-size: 0.8rem;
//   }
// `;

// MUI TextField replaced with Ant Design Select - same styling preserved
const CustomSelectTextField = styled(Select)`
  width: 300px;
  height: 40px;
  font-size: 0.8rem;
`;

function darken(amount, color) {
  return `#${Math.floor(parseInt(color.slice(1), 16) - amount * 0x1000000)
    .toString(16)
    .padStart(6, "0")}`;
}

const CustomButton = styled(Button)(
  ({ theme, gradientStart, gradientEnd, borderRadius }) => ({
    background: `linear-gradient(45deg, ${gradientStart || "#4c6ef5"} 30%, ${
      gradientEnd || "#4c6ef5"
    } 90%)`,
    border: 0,
    borderRadius: borderRadius || "8px",
    color: "white",
    padding: "6px 12px",
    fontSize: "0.7rem",
    fontWeight: "bold",
    transition: "all 0.3s ease-in-out",
    "&:hover": {
      background: `linear-gradient(45deg, ${
        gradientStart ? gradientStart : "#3a57da"
      } 100%, ${gradientEnd ? gradientEnd : "#00a2a9"} 90%)`,
      transform: "translateY(-3px)",
      boxShadow: "0 6px 20px rgba(0, 0, 0, 0.3)",
    },
  })
);

CustomButton.defaultProps = {
  variant: "contained",
  size: "small",
};

const BackButton = styled(Button)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "4px 12px",
  background: "linear-gradient(45deg, #0072E5, #003A75)",
  borderRadius: "50px",
  color: "white",
  fontSize: "14px",
  fontWeight: "bold",
  textTransform: "none",
  boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
  transition: "all 0.3s ease-in-out",
  cursor: "pointer",
  border: "none",
  "& .icon": {
    marginRight: "10px",
    fontSize: "20px",
  },

  "&:hover": {
    background: "linear-gradient(45deg, #0072E5, #003A75)",
    transform: "translateY(-3px)",
    boxShadow: "0 6px 20px rgba(0, 0, 0, 0.3)",
  },

  "&:active": {
    transform: "scale(0.98)",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
  },
}));

// MUI Tooltip removed - use Ant Design Tooltip component directly where needed
// const CustomTooltip = styled(Tooltip)(({ theme }) => ({
//   [`& .${tooltipClasses.tooltip}`]: {
//     backgroundColor: "#ffffff",
//     color: "#ffffff",
//     fontSize: "14px",
//     borderRadius: "8px",
//     boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
//     padding: "10px 15px",
//     maxWidth: "300px",
//   },
//   [`& .${tooltipClasses.arrow}`]: {
//     color: "#1e272e",
//   },
// }));

const StyledSpan = styled("span")({
  cursor: "pointer",
  color: "#007bff",
  textDecoration: "underline",
  fontWeight: "bold",
  fontSize: "12px",
});

// MUI IconButton removed - use Ant Design Button with icon prop where needed
// const StyledIconButton = styled(IconButton)`
//   transition: all 0.3s ease-in-out;
//   color: #fff;
//   height: 28px;
//   width: 28px;
//   background-color: ${({ bgColor }) => bgColor};

//   &:hover {
//     background-color: ${({ hoverBgColor }) => hoverBgColor};
//     transform: translateY(-3px);
//     box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
//   }
// `;

// MUI TextField replaced with Ant Design Input - same styling preserved
const StyledCustomTextField = styled(Input)`
  width: 300px;
  color: #495057;
  font-size: 14px;
  border-radius: 8px;
  border-color: #dfe1e5;
  box-shadow: inset 0px 0px 8px rgba(0, 0, 0, 0.1);
`;

// MUI TextField replaced with Ant Design Select - same styling preserved
const StyledCustomSelectTextField = styled(Select)`
  width: 300px;
  color: #495057;
  font-size: 13px;
  border-radius: 8px;

  &:hover .ant-select-selector {
    border-color: #0074b7;
  }
`;

// MUI MenuItem replaced with Ant Design Menu.Item - same styling preserved
const CustomMenuItem = styled(Menu.Item)`
  color: #333;
  font-size: 13px;
  padding: 8px 16px;
  transition: all 0.2s ease;

  &:hover {
    background-color: #0074b7;
    color: #fff;
  }

  &:focus {
    background-color: #0074b7;
    color: #fff;
  }
`;

const StyledButton = styled(Button)`
  margin-left: 12px;
  padding: 5px 10px;
  background-color: ${(props) => props.bgColor || "#1976d2"};
  color: #fff;
  border-radius: 10px;
  width: 80px;
  transition: "all 0.3s ease-in-out",
  &:hover {
    background-color: ${(props) => props.hoverColor || "#1565c0"};
      transform: "translateY(-3px)",
      box-shadow: "0 6px 20px rgba(0, 0, 0, 0.3)",
  }

  &.MuiInputBase-root {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    height: 40px;
    font-size: 0.8rem;
  }

  &.MuiInputLabel-root {
    font-size: 0.6rem;
  }
`;

const SubmitButton = styled(Button)(({ theme }) => ({
  backgroundColor: "#28a745", // Green color for button
  color: "#fff", // White text
  padding: "6px 12px",
  borderRadius: "8px",
  fontSize: "12px",
  fontWeight: "bold",
  textTransform: "uppercase",
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: "#218838",
    boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.2)",
  },
  "&:active": {
    backgroundColor: "#1e7e34",
  },
  "&:disabled": {
    backgroundColor: "#c3e6cb",
    color: "#fff",
  },
}));

const AddButton = styled(Button)`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  background: linear-gradient(45deg, #007bff, #005cbf);
  border-radius: 50px;
  color: #fff;
  font-size: 14px;
  font-weight: bold;
  text-transform: none;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease-in-out;
  cursor: pointer;
  border: none;

  .icon {
    margin-right: 10px;
    font-size: 20px;
  }

  &:hover {
    background: linear-gradient(45deg, #0069d9, #004aa5);
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  }

  &:active {
    transform: scale(0.98);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
    background: linear-gradient(45deg, #005cbf, #003c8f);
  }
`;

const RecentlyDeletedButton = styled(Button)`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  background: linear-gradient(45deg, #dc3545, #b52a35);
  border-radius: 50px;
  color: #fff;
  font-size: 14px;
  font-weight: bold;
  text-transform: none;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease-in-out;
  cursor: pointer;
  border: none;

  .icon {
    margin-right: 10px;
    font-size: 20px;
  }

  &:hover {
    background: linear-gradient(45deg, #c82333, #a1202a);
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  }

  &:active {
    transform: scale(0.98);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
    background: linear-gradient(45deg, #bd2130, #8a1a24);
  }
`;

const DeleteButton = styled(Button)(({ theme }) => ({
  background: "linear-gradient(45deg, #ff4d4d, #ff1a1a)",
  color: "#fff",
  padding: "4px 8px",
  borderRadius: "50px",
  fontSize: "14px",
  fontWeight: "bold",
  textTransform: "none",
  boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
  transition: "all 0.3s ease-in-out",
  cursor: "pointer",
  border: "none",

  "& .MuiSvgIcon-root": {
    marginRight: "8px",
    fontSize: "20px",
  },

  "&:hover": {
    background: "linear-gradient(45deg, #ff1a1a, #e60000)",
    transform: "translateY(-3px)",
    boxShadow: "0 6px 25px rgba(0, 0, 0, 0.3)",
  },

  "&:active": {
    transform: "scale(0.98)",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
    background: "linear-gradient(45deg, #e60000, #c70000)",
  },
}));

// MUI Tabs removed - use Ant Design Tabs directly with appropriate styling
// const CustomTabs = styled(Tabs)`
//   & .MuiTabs-flexContainer {
//     justify-content: space-between;
//   }

//   & .MuiTabs-indicator {
//     display: none;
//   }
// `;

// MUI Tab removed - use Ant Design Tabs.TabPane with custom styling
// const CustomTab = styled(Tab)`
//   background: ${(props) =>
//     props.selected
//       ? "linear-gradient(135deg, #0072e5 30%, #005bb5 90%)"
//       : "#f8f9fa"};
//   color: ${(props) => (props.selected ? "#fff" : "#495057")} !important;
//   text-transform: none;
//   padding: 6px 12px;
//   min-width: 72px;
//   min-height: 30px;
//   border-radius: 6px;
//   margin: 0 2px;
//   transition: background-color 0.2s ease, transform 0.2s ease;
//   box-shadow: ${(props) =>
//     props.selected ? "0px 4px 12px rgba(0, 0, 0, 0.1)" : "none"};

//   &:hover {
//     background-color: ${(props) => (props.selected ? "#005bb5" : "#e9ecef")};
//     transform: scale(1.03);
//   }

//   &:active {
//     transform: scale(0.97);
//   }

//   &:not(:last-of-type) {
//     margin-right: 4px;
//   }
// `;

// MUI Grid removed - use Ant Design Row/Col or styled div
// const InteractiveContainer = styled(Grid)(({ theme }) => ({
//   backgroundColor: theme.palette.grey[100],
//   padding: "10px",
//   borderRadius: "8px",
//   boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
// }));

const UpdateButton = styled(Button)(({ theme }) => ({
  background: "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
  border: 0,
  borderRadius: 8,
  boxShadow: "0 3px 5px 2px rgba(33, 203, 243, .3)",
  color: "white",
  height: 30,
  padding: "10px 25px",
}));

const ArrowButton = styled(Button)`
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 10px;
  padding: 2px 4px;
  font-size: 10px;
  cursor: pointer;
  margin: 5px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

  &:hover {
    background-color: #0056b3;
  }

  &:active {
    background-color: #003f7f;
    box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
  }
`;

// const CustomTimeField = styled(TimePicker)(({ theme }) => ({
//   width: "100%",
//   maxWidth: 200,
//   "& .MuiInputBase-root": {
//     height: 40,
//     fontSize: "0.8rem",
//   },
//   "& .MuiInputLabel-root": {
//     fontSize: "0.8rem",
//   },
//   [theme.breakpoints.up("sm")]: {
//     width: 200,
//   },
//   [theme.breakpoints.up("md")]: {
//     width: 250,
//   },
//   [theme.breakpoints.up("lg")]: {
//     width: 300,
//   },
// }));

const YesButton = styled(Button)`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px 12px;
  background: linear-gradient(45deg, #4caf50, #388e3c);
  border-radius: 50px;
  color: #fff;
  font-size: 14px;
  font-weight: bold;
  text-transform: none;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease-in-out;
  cursor: pointer;
  border: none;

  & .icon {
    margin-right: 10px;
    font-size: 20px;
  }

  &:hover {
    background: linear-gradient(45deg, #43a047, #2e7d32);
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  }

  &:active {
    transform: scale(0.98);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
    background: linear-gradient(45deg, #388e3c, #1b5e20);
  }
`;

const CancelButton = styled(Button)`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px 12px;
  background: linear-gradient(45deg, #d9534f, #c9302c);
  border-radius: 50px;
  color: #fff;
  font-size: 14px;
  font-weight: bold;
  text-transform: none;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease-in-out;
  cursor: pointer;
  border: none;

  & .icon {
    margin-right: 10px;
    font-size: 20px;
  }

  &:hover {
    background: linear-gradient(45deg, #c9302c, #a71d1a);
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
    color: #fff;
  }

  &:active {
    transform: scale(0.98);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
    background: linear-gradient(45deg, #ac2925, #841d1a);
    color: #fff;
  }
`;

const StyledForm = styled(Form)`
  .ant-form-item {
    margin-bottom: 5px;
  }
`;

StyledForm.defaultProps = {
  name: "basic",
  // labelCol: {
  //   span: 10,
  // },
  // wrapperCol: {
  //   span: 14,
  // },
  // autoComplete: "off",
  // style: {
  //   maxWidth: "600px",
  // },
};

const CustomCard = styled(Card)`
  height: 100%;
  max-height: 90%;
  overflow: auto;

  /* Custom Scrollbar for WebKit Browsers */
  &::-webkit-scrollbar {
    width: 6px !important;
  }

  &::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 10px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #555;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
  }

  /* Custom Scrollbar for Firefox */
  scrollbar-width: thin;
  scrollbar-color: #d9e4ec #f1f1f1;
`;

const StyledTabs = styled(Button)`
  margin: 0 4px;
  border-radius: 25px;
  padding: 8px 16px;
  font-size: 12px;
  font-weight: 500;
  border: ${({ selectedIndex, index }) =>
    selectedIndex === index ? "2px solid #1890ff" : "2px solid transparent"};
  background: ${({ selectedIndex, index }) =>
    selectedIndex === index
      ? "linear-gradient(45deg, #1890ff, #4e73df)"
      : "#f0f0f0"};
  color: ${({ selectedIndex, index }) =>
    selectedIndex === index ? "#fff" : "#000"};
  transition: background 0.3s ease, box-shadow 0.3s ease, color 0.3s ease;
  box-shadow: ${({ selectedIndex, index }) =>
    selectedIndex === index ? "0 4px 12px rgba(24, 144, 255, 0.3)" : "none"};
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  outline: ${({ selectedIndex, index }) =>
    selectedIndex === index ? "none" : "2px solid transparent"};
`;

const CustomSider = styled(Sider)`
  height: 100vh;
  overflow-y: ${(props) => (props.scrollable ? "auto" : "hidden")};
  scroll-behavior: smooth;

  &::-webkit-scrollbar {
    width: 12px;
  }

  &::-webkit-scrollbar-thumb {
    background: linear-gradient(135deg, #6a11cb, #2575fc);
    border-radius: 10px;
    border: 2px solid #fff;
    box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.25);
  }

  &::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(135deg, #4e54c8, #8f94fb);
    transform: scale(1.1);
    transition: background 0.3s ease, transform 0.2s ease;
  }

  &::-webkit-scrollbar-track {
    background: radial-gradient(circle, #f3f4f6, #e2e6eb);
    border-radius: 10px;
    border: 1px solid #d4d4d8;
  }

  scrollbar-width: thin;
  scrollbar-color: #bfd7ed #f3f4f6;

  &:hover {
    scrollbar-color: #4e54c8 #e2e6eb;
  }
`;

const WelcomeMessage = styled(Typography.Text)`
  font-size: 14px;
  font-weight: 500;
  color: #d4f1f4;
  background: linear-gradient(90deg, #d4f1f4, #d4f1f4);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-shadow: 0px 1px 2px rgba(0, 0, 0, 0.2);
  margin: 0;
  padding: 0;

  @keyframes glow {
    0% {
      text-shadow: 0 0 5px #bfd7ed, 0 0 10px #bfd7ed, 0 0 15px #75baff;
    }
    50% {
      text-shadow: 0 0 10px #bfd7ed, 0 0 20px #bfd7ed, 0 0 30px #40a9ff;
    }
    100% {
      text-shadow: 0 0 5px #bfd7ed, 0 0 10px #75baff, 0 0 20px #bfd7ed;
    }
  }
`;

const StyledMenuItem = styled(Menu.Item)`
  padding-bottom: 10px;
  margin-bottom: 10px;

  &:hover {
    color: #fff !important;
  }
`;

const FormItem = styled(Form.Item)`
  width: 100%;
  max-width: 500px;
  margin-bottom: 20px;

  label {
    font-weight: bold;
    color: #4a6cf7;
  }

  input {
    font-size: 16px;
    border-radius: 8px;
  }
`;

const FormContainer = styled(Form)`
  width: 100%;
  max-width: 400px;
  min-width: 400px;
  margin-top: 35px;
  padding: 30px;
  border-radius: 12px;
  background-color: #fff;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.5);

  @media (max-width: 420px) {
    min-width: auto;
    max-width: 90%;
  }
`;

const shakeSuccess = keyframes`
  0%, 100% {
    transform: rotate(0deg);
  }
  25% {
    transform: rotate(5deg);
  }
  50% {
    transform: rotate(-5deg);
  }
  75% {
    transform: rotate(5deg);
  }
`;

const shakeError = keyframes`
  0%, 100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-5px);
  }
  50% {
    transform: translateX(5px);
  }
  75% {
    transform: translateX(-5px);
  }
`;

const shakeInfo = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
`;

// Styled component for the animated icon
const AnimatedIcon = styled.div`
  &.success {
    animation: ${shakeSuccess} 0.8s ease;
  }
  &.error {
    animation: ${shakeError} 0.8s ease;
  }
  &.info {
    animation: ${shakeInfo} 0.8s ease;
  }
`;

const FileInputWrapper = styled.div`
  display: inline-block;
  position: relative;
  width: 100%;
  max-width: 300px;

  label {
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #4facfe, #00f2fe);
    color: white;
    padding: 5px 10px;
    border-radius: 5px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    text-align: center;

    &:hover {
      //background-color: #40a9ff;
      background: linear-gradient(135deg, #6bdcff, #3fc4fe);
    }
  }

  input[type="file"] {
    opacity: 0;
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    cursor: pointer;
  }
`;

const FileNameDisplay = styled.div`
  margin-top: 10px;
  font-size: 12px;
  color: #595959;
  text-align: center;
`;

const StyledSelect = styled(Select)`
  .ant-select-selector {
    border-radius: 0px !important;
    padding: 5px !important;
    border: 1px solid #d9d9d9;
    width: 300px;
  }
  .ant-select-dropdown {
    border-radius: 0px !important;
  }
`;

const StyledInput = styled(Input)`
  border-radius: 10px 
  padding: 8px 
   color: #6f7f89
  width: 300px;
  ::placeholder {
    color: #6f7f89 !important;
    opacity: 1;
  }
`;

const StyledInputSelect = styled(Select)`
  height: 40px;
  border-radius: 25px;
  width: 100%;

  .ant-select-selector {
    height: 40px !important;
    padding: 0 25px !important; /* Adjusted padding */
    border-radius: 25px !important;
    display: flex;
    align-items: center;
  }

  .ant-select-arrow {
    right: 15px !important;
    top: 20px;
  }
`;

const StyledLoginInput = styled(Input)`
  height: 40px;
  padding: 25px;
  border-radius: 25px;
  width: 100%;
`;

const CustomNewTabs = styled(Tabs)`
  .ant-tabs-nav {
    margin-bottom: 0px;
    background-color: #f5f5f5;
    border-radius: 8px;
    padding: 8px;
  }

  .ant-tabs-tab {
    font-size: 14px;
    font-weight: 500;
    color: rgb(243, 239, 239);
    border-radius: 6px;
    padding: 8px 16px;
    transition: all 0.3s ease;
    margin-bottom: 5px;
  }

  .ant-tabs-tab.ant-tabs-tab-active {
    color: #fff !important;
    font-weight: 500;
    box-shadow: 8px 0 8px rgba(0, 0, 0, 0.15), -8px 0 8px rgba(0, 0, 0, 0.15),
      0 8px 8px rgba(0, 0, 0, 0.15);
  }

  .ant-tabs-tab:hover {
    background-color: rgb(254, 255, 254);
    color: rgb(22, 101, 44);
  }

  .ant-tabs-ink-bar {
    background-color: rgb(35, 73, 53);
    height: 4px;
    border-radius: 2px;
    color: #fff;
  }
`;
const StyledSearch = styled(Search)`
  height: 00px;
  // border-radius: 25px;
  width: 100%;
  .ant-input {
    border-color: #23523d; /* Red border for the input */
    // border-radius: 20px;
  }
  .ant-input-group-addon{
     border-color: #23523d; /* Red border for the input */
     border-radius: 20px;
  }
  } 
  .ant-input-group-addon .anticon {
    color: #23523d; /* Green color for the search icon */
    font-size: 16px; /* Adjust icon size */
    transition: transform 0.2s ease; /* Smooth scaling effect */
  }
  .ant-input-group-addon .anticon:hover {
    transform: scale(1.2);
    color: #1a3d2b; 
  }
     .ant-btn {
    border-color:  #1a3d2b !important; 
    color: red !important; 
    border-radius: 50%;
    transition: all 0.3s ease;
  }
  .ant-btn:hover {
    background-color: rgba(35, 58, 46, 0.1); /* Light red background on hover */
    border-color: darkred; /* Darker red border on hover */
  }
`;
const CustomWhatsAppTabs = styled(Tabs)`
.ant-tabs-nav {
    border-bottom: none !important;
    box-shadow: none !important;
  }

  .ant-tabs-nav::before {
    display: none !important;
  }

  .ant-tabs-nav {
    border-bottom: none !important;
    display: flex;
    alignItems:"center"
    justify-content: center;
  }

  .ant-tabs-tab {
    background-color: #F0F2F5;
    border-radius: 20px;
    margin: 0 5px !important; 
    padding: 6px 12px !important;
    font-size: 12px;
    text-transform: uppercase;
    font-weight: 500;
    color: #000 !important;
  }

  .ant-tabs-tab-active {
    background-color:rgb(35, 53, 37) !important;
    color: #ffffff !important;
  }

  .ant-tabs-ink-bar {
    display: none !important;
  }
    .ant-tabs-tab.ant-tabs-tab-active .ant-tabs-tab-btn {
  color: #ffffff !important;
}
`;

const CustomMenu = styled(Menu)`
  background: transparent !important;
  .ant-menu-item,
  .ant-menu-submenu {
    background: transparent !important;
    margin-bottom: 10px;
  }

  .ant-menu-item {
    margin-bottom: 10px;
    width: 0;
  }

  .ant-menu-submenu-title {
    background: transparent !important;
  }

  .ant-menu-sub {
    background: transparent !important;
  }

  .ant-menu-item:hover,
  .ant-menu-item-active,
  .ant-menu-item-selected,
  .ant-menu-submenu:hover,
  .ant-menu-submenu-active,
  .ant-menu-submenu-selected {
    background: transparent !important;
  }

  .ant-menu-submenu-popup {
    background: transparent !important;
  }
`;

const StyledLoginButton = styled(Button)`
  width: 100%;
  height: 45px;
  background: #2d654d !important;
  color: white !important;
  font-size: 16px;
  font-weight: bold;
  border-radius: 25px;
  margin-top: 10px;
  padding: 10px;

  &:hover {
    background: #23523d !important;
  }
`;

const StyledCancelButton = styled(Button)`
  width: 90%;
  height: 35px;
  color: #495057 !important;
  font-size: 12px;
  font-weight: 500;
  border-radius: 30px !important;
  padding: 8px;
  border-top: 1px solid lightgray;

  &:hover {
    background: #f5f5f5 !important;
  }
`;

const StyledLoginPassword = styled(Input.Password)`
  height: 50px;
  border-radius: 25px;
  width: 100%;

  & input {
    padding:10px 15px
    border-radius: 25px;
  }
`;

const StyledSettingInput = styled(Input)`
  height: 50px;
  border-radius: 25px;
  width: 100%;

  & input {
    padding:10px 15px
    border-radius: 25px;
  }
`;

const GreenCheckbox = styled(Checkbox)`
  .ant-checkbox-inner {
    border-color: green;
    box-shadow: 0px 0px 4px rgba(0, 128, 0, 0.6);
    border-color: transparent !important;
  }

  .ant-checkbox-checked .ant-checkbox-inner {
    background-color: green !important;
    border-color: transparent !important;
    box-shadow: 0px 0px 6px rgba(0, 128, 0, 0.8);
  }

  .ant-checkbox-checked::after {
    border-color: transparent !important;
  }
`;

const StyledPhoneInput = styled(PhoneInput)`
  width: 90%;
  height: 40px;
  border-radius: 25px;
  padding: 10px 15px;
  font-size: 16px;
  border: 1px solid #ccc;
  outline: none;

  & input {
    border: none;
    outline: none;
    width: 90%;
    font-size: 16px;
    color: #333;
  }

  & .PhoneInputCountry {
    margin-right: 10px;
  }

  & .PhoneInputCountrySelect {
    border: none;
    background: transparent;
    cursor: pointer;
  }
`;

const flipAnimation = keyframes`
  0% { transform: rotateY(0); }
  100% { transform: rotateY(180deg); }
`;

// const FlipContainer = styled.div`
//   // perspective: 1000px;
//   padding: 10px;
//   width: 100%;
//   height: 350px;
//   overflow-y: scroll;
//   // overflow-x: hidden;
// `;

// const FlipInner = styled.div`
//   width: 100%;
//   height: 100%;
//   transform-style: preserve-3d;
//   transition: transform 0.6s;
//   transform: ${({ flipped }) => (flipped ? "rotateY(180deg)" : "rotateY(0)")};
//   position: relative;
// `;

// const FlipFront = styled.div`
//   width: 80%;
//   height: 100%;
//   position: absolute;
//   backface-visibility: hidden;
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   justify-content: center;StyledSelect
//   background: #f5f5f5;
//   padding: 20px;
//   border-radius: 8px;
//   box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
// `;

// const FlipBack = styled(FlipFront)`
//   transform: rotateY(180deg);
//   background: white;
// `;

// const FlipItem = styled.div`
//   display: flex;
//   align-items: center;
//   padding: 12px;
//   border-radius: 8px;
//   background: #e5e5e5;
//   margin-bottom: 8px;
//   cursor: pointer;
//   transition: all 0.3s;
//   box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

//   &:hover {
//     background: #d4d4d4;
//   }
// `;

const FlipContainer = styled.div`
  padding: 10px;
  width: 100%;
  height: 350px;
  overflow-y: auto;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const FlipInner = styled.div`
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.6s;
  transform: ${({ flipped }) => (flipped ? "rotateY(180deg)" : "rotateY(0)")};
  position: relative;
`;

const FlipFront = styled.div`
  width: 100%;
  max-width: 600px;
  height: 100%;
  position: absolute;
  backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  // background: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow-y: auto;
`;

const FlipBack = styled(FlipFront)`
  transform: rotateY(180deg);
  background: white;
`;

const FlipItem = styled.div`
  display: flex;
  align-items: center;
  padding: 12px;
  border-radius: 8px;
  background: #e5e5e5;
  margin-bottom: 8px;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  &:hover {
    background: #d4d4d4;
  }
`;

const IconWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  transition: transform 0.3s ease;
  &:hover {
    transform: scale(1.1);
  }
`;

const QuickReplyButton = styled(Button)`
  height: 30px;
  background: #007acc !important;
  color: white !important;
  font-size: 14px;
  font-weight: 500;
  border-radius: 25px;
  padding: 4px 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
  transition: all 0.2s ease;
  border: none;

  &:hover {
    background: #005fa3 !important;
    transform: translateY(-1px);
  }

  &:disabled {
    cursor: not-allowed;
  }
`;

const GlobalGreenCheckbox = styled(Checkbox)`
  .ant-checkbox-inner {
    width: 22px;
    height: 22px;
    border-color: green !important;
    box-shadow: 0px 0px 4px rgba(0, 128, 0, 0.6);
  }

  .ant-checkbox-checked .ant-checkbox-inner {
    background-color: green !important;
    border-color: green !important;
    box-shadow: 0px 0px 6px rgba(0, 128, 0, 0.8);
  }

  .ant-checkbox-checked .ant-checkbox-inner::after {
    border-color: white !important;
  }

  .ant-checkbox-wrapper {
    font-size: 18px;
  }
`;

const BackButtonStyled = styled(Button)`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  background: #3f51b5;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 25px;
  height: 35px;
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.2);
  transition: transform 0.2s ease-in-out;

  &:hover {
    background: #3f51b5 !important;
    box-shadow: 0px 6px 10px rgba(0, 0, 0, 0.3);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(1px);
  }
`;

const StyledFormSelect = styled(Select)`
  .ant-select-selector {
    height: 40px !important;
    padding: 10px !important;
    border-radius: 25px !important;
    border: 1px solid #d9d9d9 !important;
    width: 100% !important;
    display: flex;
    align-items: center;
  }

  .ant-select-dropdown {
    border-radius: 10px !important;
  }
`;

const StyledFormInput = styled(Input)`
  height: 20px;
  padding: 20px;
  border-radius: 25px;
  width: 100%;
`;
const GlobalGreenRadioGroup = styled(Radio.Group)`
  .ant-radio-button-wrapper {
    border-color: green !important;
    box-shadow: 0px 0px 4px rgba(8, 78, 8, 0.6);
    font-size: 18px;
  }

  .ant-radio-button-wrapper-checked {
    background-color: green !important;
    border-color: green !important;
    box-shadow: 0px 0px 6px rgba(7, 39, 7, 0.8);
  }

  .ant-radio-button-wrapper-checked .ant-radio-button-inner {
    border-color: white !important;
  }

  .ant-radio-button-wrapper-checked .ant-radio-inner {
    background-color: green !important;
    border-color: green !important;
  }

  .ant-radio-button-wrapper-disabled {
    border-color: #d9d9d9 !important;
    background-color: #f5f5f5 !important;
  }

  .ant-radio-inner {
    border-color: green !important;
  }

  .ant-radio-checked .ant-radio-inner {
    background-color: rgb(16, 94, 19) !important;
    border-color: rgb(16, 94, 19) !important;
  }

  .ant-radio-inner::after {
    background-color: white !important;
  }
`;
const GlobalGreenSelect = styled(Select)`
  .ant-select-selector {
    border-color: green !important;
    box-shadow: 0px 0px 4px rgba(0, 128, 0, 0.6);
    font-size: 18px;
  }

  .ant-select-selector:focus,
  .ant-select-selector:hover {
    border-color: green !important;
    box-shadow: 0px 0px 4px rgba(0, 128, 0, 0.6);
  }

  .ant-select-item-option-selected:not(.ant-select-item-option-disabled) {
    background-color: green !important;
    color: white !important;
  }

  .ant-select-item-option-active {
    background-color: rgba(0, 128, 0, 0.2) !important;
  }

  .ant-select-item-option {
    font-size: 16px;
  }

  .ant-select-item-option-disabled {
    background-color: #f5f5f5 !important;
    color: #d9d9d9 !important;
  }
`;

const ExpiryTag = styled(Tag)`
  font-weight: bold;
  padding: 8px 13px;
  font-size: 14px;
  border-radius: 8px;
  color: #fff;
  border: 1px solid #fff;
  background: ${({ isexpired }) =>
    isexpired
      ? "linear-gradient(135deg, #ff4d4f, #d9363e)"
      : "linear-gradient(135deg, #87d068, #32a852)"};
  box-shadow: ${({ isexpired }) =>
    isexpired
      ? "0 0 10px rgba(217, 54, 62, 0.8)"
      : "0 0 10px rgba(50, 168, 82, 0.8)"};
  }
`;

const ToggleButton = styled.button`
  background-color: ${({ open }) => (open ? "#ff4d4f" : "#1890ff")};
  padding: 10px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  transition: all 0.3s ease-in-out;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
  border: none;
  outline: none;
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
`;

const bounceUpDown = keyframes`
  0% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-5px) scale(1.1);
  }
  100% {
    transform: translateY(0) scale(1);
  }
`;

const TemplateButton = styled(Button)`
  height: 30px;
  font-size: 14px;
  border-radius: 25px;
  padding: 4px 16px;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #d9d9d9;

  ${({ isExpired }) =>
    isExpired &&
    css`
      border-color: #ff4d4f;
      color: #ff4d4f;
      animation: ${bounceUpDown} 1s infinite ease-in-out;
    `}

  &:hover {
    border-color: #40a9ff;
    color: #40a9ff;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const PopoverContent = styled.div`
  background: linear-gradient(135deg, #ff6b6b, #ffa502);
  color: white;
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.2);
  text-align: center;
`;

const AgentCard = styled(Card)`
  border-radius: 10px;
  transition: all 0.3s ease-in-out;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  &:hover {
    transform: scale(1.03);
    box-shadow: 0px 6px 12px rgba(0, 0, 0, 0.15);
  }
  cursor: pointer;
`;

const ScrollableList = styled.div`
  max-height: 450px;
  overflow-y: auto;
  padding: 10px;
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: #1890ff;
    border-radius: 5px;
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  padding: 12px;
  border-radius: 8px;
  background: ${({ selected }) => (selected ? "#c3fae8" : "#fff")};
  transition: background 0.3s ease-in-out;
  cursor: pointer;
  &:hover {
    background: #e6fcf5;
  }
`;

const StyledGlobalInput = styled(Input)`
  height: 40px;
  padding: 25px;
  border-radius: 25px;
  width: 100%;
  box-shadow: none !important;
  transition: border 0.3s ease;

  &:hover {
    border: 1px solid #ced4da !important;
  }

  &:focus,
  &:focus-visible,
  &:focus-within {
    border: 1px solid lightgray !important;
    box-shadow: none !important;
    outline: none !important;
  }
`;

const StyledGlobalButton = styled(Button)`
  width: 100%;
  height: 45px;
  background: #2d654d !important ;
  color: white;
  font-size: 16px;
  font-weight: bold;
  border-radius: 5px;
  margin-top: 10px;
  border-radius: 12px;
  padding:25px

  &:hover {
    background: #23523d !important ;
    color:white !important ;
  }
`;

const StyledGlobalCancelButton = styled(Button)`
  width: 100%;
  height: 45px;
  background: #f1f3f5 !important ;
  color: white;
  font-size: 16px;
  font-weight: bold;
  border-radius: 5px;
  margin-top: 10px;
  border-radius: 12px;
  padding:25px

  &:hover {
    background: #f1f3f5 !important ;
    color:white !important ;
    }
    `;
const StyledSearchButton = styled(Button)`
  background: linear-gradient(45deg, #f06, #ff8c00);
  border: none;
  color: white;
  font-size: 16px;
  padding: 10px 20px;
  border-radius: 50px;
  transition: all 0.3s ease;

  &:hover {
    background: linear-gradient(45deg, #ff8c00, #f06);
    transform: scale(1.05);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(255, 140, 0, 0.8);
  }

  &::after {
    content: "🔍";
    margin-left: 10px;
  }
`;

const StyledNoButton = styled(Button)`
   width: 100%;
  height: 45px;
  background: #f1f3f5 !important ;
  color: white;
  font-size: 16px;
  font-weight:500;
  border-radius: 5px;
  margin-top: 10px;
  border-radius: 12px;
  padding:25px

  &:hover {
    background:  #ced4da !important ;
    color:white !important ;
  }

   &:hover {
    border: 1px solid  #ced4da !important;
  }

  &:focus,
  &:focus-visible,
  &:focus-within {
    border: 1px solid lightgray !important;
    box-shadow: none !important;
    outline: none !important;
  }
    `;

const StyledYesButton = styled(Button)`
  width: 100%;
  height: 45px;
  background: #2d654d !important ;
  color: white;
  font-size: 16px;
  font-weight:500;
  border-radius: 5px;
  margin-top: 10px;
  border-radius: 12px;
  padding:25px

  &:hover {
    background: #23523d !important ;
    color:white !important ;
  }

   &:hover {
    border: 1px solid #23523d !important;
  }

  &:focus,
  &:focus-visible,
  &:focus-within {
    border: 1px solid lightgray !important;
    box-shadow: none !important;
    outline: none !important;
  }
`;

const StyledGlobalFormInput = styled(Input)`
  height: 40px;
  padding: 25px;
  border-radius: 12px;
  width: 100%;
  box-shadow: none !important;
  transition: border 0.3s ease;

  &:hover {
    border: 1px solid #ced4da !important;
  }

  &:focus,
  &:focus-visible,
  &:focus-within {
    border: 1px solid lightgray !important;
    box-shadow: none !important;
    outline: none !important;
  }
`;
const CustomCheckbox = styled(Checkbox)`
  &.ant-checkbox-checked .ant-checkbox-inner {
    background-color: red !important;
    border-color: red !important;
  }
  &.ant-checkbox-wrapper:hover .ant-checkbox-checked .ant-checkbox-inner {
    background-color: red !important;
    border-color: red !important;
  }
  .ant-checkbox-checked .ant-checkbox-inner {
    background-color: red !important;
    border-color: white !important;
  }
  .ant-checkbox-checked::after {
    border-color: red !important;
  }
`;
const GlobalGreenSwitch = styled(Switch)`
  /* Unchecked state */
  &.ant-switch {
    background-color: rgb(
      12,
      31,
      19
    ) !important; /* Light gray for unchecked background */
    border-color: green !important; /* Green border when unchecked */
    box-shadow: 0px 0px 4px rgba(8, 78, 8, 0.6) !important; /* Subtle green shadow */
  }

  /* Checked state */
  &.ant-switch-checked {
    background-color: rgba(
      7,
      39,
      7,
      0.8
    ) !important; /* Green background when checked */
    border-color: green !important; /* Green border when checked */
    box-shadow: 0px 0px 6px rgba(7, 39, 7, 0.8) !important; /* Stronger green shadow */
  }

  /* Inner circle (handle) when checked */
  &.ant-switch-checked .ant-switch-handle::before {
    background-color: white !important; /* White handle for contrast */
  }

  /* Inner circle (handle) when unchecked */
  &.ant-switch .ant-switch-handle::before {
    background-color: #f5f5f5 !important; /* Light gray handle when unchecked */
  }

  /* Disabled state */
  &.ant-switch-disabled {
    background-color: #f5f5f5 !important; /* Faded background for disabled */
    border-color: #d9d9d9 !important; /* Gray border for disabled */
    opacity: 0.6 !important; /* Slightly faded for disabled look */
  }

  /* Label or text styling (if paired with text) */
  & + span {
    color: black !important; /* Unchecked state: black text for label */
    font-size: 20px !important; /* Matching font size from your radio group */
  }

  &.ant-switch-checked + span {
    color: white !important; /* Checked state: white text for label */
  }
`;
const CustomCascader = styled(Cascader)`
  width: 100%; /* Supports w-full class */
  max-width: 300px; /* Maintains your original 300px width as a fallback */

  & .ant-cascader-input {
    height: 40px;
    font-size: 0.8rem;
    display: flex;
    align-items: center;
    padding: 4px 11px;
  }
  .ant-cascader-menu::-webkit-scrollbar {
    width: 8px;
  }
  .ant-cascader-menu::-webkit-scrollbar-track {
    background: #e5e7eb; /* Tailwind's bg-gray-200 */
    border-radius: 4px;
  }
  .ant-cascader-menu::-webkit-scrollbar-thumb {
    background: #6b7280; /* Tailwind's bg-gray-500 */
    border-radius: 4px;
  }
  .ant-cascader-menu::-webkit-scrollbar-thumb:hover {
    background: #4b5563; /* Tailwind's bg-gray-600 */
  }
  /* Firefox */
  .ant-cascader-menu {
    scrollbar-width: thin;
    scrollbar-color: #6b7280 #e5e7eb; /* Tailwind's gray-500 and gray-200 */
  }
  /* Target the dropdown menu container */
  & .ant-cascader-dropdown {
    .ant-cascader-menu {
      max-height: 200px;
      overflow-y: auto;
      border-radius: 4px;

      /* WebKit browsers (Chrome, Safari, Edge) */
      &::-webkit-scrollbar {
        width: 6px;
      }

      &::-webkit-scrollbar-track {
        background: #f5f5f5;
        border-radius: 3px;
      }

      &::-webkit-scrollbar-thumb {
        background: #888;
        border-radius: 3px;
      }

      &::-webkit-scrollbar-thumb:hover {
        background: #555;
      }

      /* Firefox */
      scrollbar-width: thin;
      scrollbar-color: #888 #f5f5f5;
    }

    .ant-cascader-menu-item {
      font-size: 0.8rem;
      padding: 8px 12px;
    }
  }
`;
export {
  CustomCascader,
  GlobalGreenSwitch,
  CustomCheckbox,
  StyledSearch,
  StyledSearchButton,
  GlobalGreenSelect,
  GlobalGreenRadioGroup,
  CustomTextField,
  CustomTextAreaField,
  StyledTypography,
  CustomButton,
  CustomShineTextField,
  BackButton,
  CustomSelectTextField,
  StyledCheckTypography,
  StyledCheckbox,
  CheckboxContainer,
  LoadingContainer,
  LoadingTypography,
  StyledSpan,
  StyledCustomTextField,
  StyledCustomSelectTextField,
  CustomMenuItem,
  StyledButton,
  SubmitButton,
  RecentlyDeletedButton,
  AddButton,
  UpdateButton,
  ArrowButton,
  DeleteButton,
  YesButton,
  CancelButton,
  StyledForm,
  CustomCard,
  StyledTabs,
  CustomSider,
  WelcomeMessage,
  StyledMenuItem,
  FormItem,
  FormContainer,
  AnimatedIcon,
  FileNameDisplay,
  FileInputWrapper,
  StyledSelect,
  StyledInput,
  CustomNewTabs,
  CustomMenu,
  StyledLoginInput,
  StyledLoginButton,
  StyledLoginPassword,
  StyledSettingInput,
  GreenCheckbox,
  CustomWhatsAppTabs,
  StyledInputSelect,
  StyledPhoneInput,
  flipAnimation,
  FlipContainer,
  FlipInner,
  FlipFront,
  FlipBack,
  IconWrapper,
  QuickReplyButton,
  FlipItem,
  GlobalGreenCheckbox,
  BackButtonStyled,
  StyledFormSelect,
  StyledFormInput,
  ExpiryTag,
  ToggleButton,
  TemplateButton,
  PopoverContent,
  AgentCard,
  ScrollableList,
  ContactItem,
  StyledCancelButton,
  StyledGlobalInput,
  StyledGlobalButton,
  StyledGlobalCancelButton,
  StyledNoButton,
  StyledYesButton,
  StyledGlobalFormInput,
};
