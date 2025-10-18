import { useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import SuccessSnac from "./components/common/SuccessSnac/SuccessSnac";
import { clearError } from "./actions/errorSlice/errorSlice";
import Bar from "./components/layout/Bar/layout";
import "./index.css";
import AccountSetting from "./components/container/accountsetting/AccountSetting";
import { ConfigProvider, theme, App as AntApp } from "antd";
import MenuBar from "./components/layout/menubar/MenuBar";
import { Outlet } from "react-router-dom";
import showNotification from "./components/common/SuccessSnac/Notification";
import CollapsibleSidebar from "./components/layout/NewLayout/NewBar";
import MultiTenantAuth from "./utils/multiTenantAuth";
import AuthGuard from "./components/guards/AuthGuard";
function App() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const url = location.pathname;
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const errorSlice = useSelector((state) => state.errorSlice || {});
  const { open, msg, severity } = errorSlice;
  console.log(open, "open");
  useEffect(() => {
    if (open) {
      // Ensure msg is always a string to prevent React rendering errors
      const safeMsg = typeof msg === 'object' && msg !== null
        ? (msg.message || msg.Message || JSON.stringify(msg))
        : String(msg || 'An error occurred');

      showNotification({
        type: severity,
        message: severity,
        description: safeMsg,
      });
      setTimeout(() => {
        dispatch(clearError());
      }, 1000);
    }
  }, [open]);
  const currentTheme = useSelector((state) => state.themeSlice?.theme);

  useEffect(() => {
    document.body.className = `app-container ${currentTheme}`;
  }, [currentTheme]);

  // Unified theme configuration for entire app
  const themeConfig = {
    algorithm:
      currentTheme === "dark"
        ? theme.darkAlgorithm
        : theme.defaultAlgorithm,
    token: {
      colorPrimary: "#25D366", // WhatsApp Green
      colorBgContainer: currentTheme === "dark" ? "#2d2d2d" : "#ffffff",
      colorText: currentTheme === "dark" ? "#ffffff" : "#2C3E50",
      colorBorder: currentTheme === "dark" ? "#404040" : "#E1E8ED",
      colorBgElevated: currentTheme === "dark" ? "#2d2d2d" : "#ffffff",
    },
  };

  if (url === "/account-setting") {
    return (
      <ConfigProvider theme={themeConfig}>
        <AntApp>
          <div className={`app-container ${currentTheme}`}>
            <AccountSetting />
          </div>
        </AntApp>
      </ConfigProvider>
    );
  }

  return (
    <AuthGuard>
      <ConfigProvider theme={themeConfig}>
        <AntApp>
          <div className={`app-container ${currentTheme}`}>
            {role && role.toLowerCase() === "admin" ? <MenuBar /> : <Bar />}
            <Outlet />
          </div>
        </AntApp>
      </ConfigProvider>
    </AuthGuard>
  );
}

export default App;
