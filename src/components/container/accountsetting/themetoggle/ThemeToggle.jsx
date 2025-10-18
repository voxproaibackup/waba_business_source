import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Switch } from "antd";
import { toggleTheme } from "../../../../actions/theme/theme";
import { BulbOutlined, MoonOutlined } from "@ant-design/icons";

const ThemeToggle = () => {
  const dispatch = useDispatch();
  const currentTheme = useSelector((state) => state.themeSlice?.theme);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <BulbOutlined
        style={{ color: currentTheme === "light" ? "#fbc02d" : "#aaa" }}
      />
      <Switch
        checked={currentTheme === "dark"}
        onChange={() => dispatch(toggleTheme())}
      />
      <MoonOutlined
        style={{ color: currentTheme === "dark" ? "#fbc02d" : "#aaa" }}
      />
    </div>
  );
};

export default ThemeToggle;
