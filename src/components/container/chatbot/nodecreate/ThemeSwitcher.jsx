import React, { useState } from "react";
import { ThemeProvider } from "styled-components";
import { darkTheme, lightTheme } from "./theme";
import Flow from "./NodeCreate";
import { Panel, ReactFlowProvider } from "@xyflow/react";
import { StyledGlobalCancelButton } from "../../../common/styles/GlobalStyles";

const ThemeSwitcher = () => {
  const [mode, setMode] = useState("light");
  const theme = mode === "light" ? lightTheme : darkTheme;

  const toggleMode = () => {
    setMode((m) => (m === "light" ? "dark" : "light"));
  };

  return (
    <ReactFlowProvider>
      <ThemeProvider theme={theme}>
        {/* <Flow>
          <Panel position="top-left">
            <StyledGlobalCancelButton
              style={{
                color: "#000",
                padding: "6px",
                height: "35px",
                fontSize: "12px",
                fontWeight: "500",
              }}
              onClick={toggleMode}
            >
              Switch Mode
            </StyledGlobalCancelButton>
          </Panel>
        </Flow> */}
        <Flow></Flow>
      </ThemeProvider>
    </ReactFlowProvider>
  );
};

export default ThemeSwitcher;
