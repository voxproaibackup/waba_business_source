import styled from "styled-components";
// MUI ListItem replaced with a simple div - same functionality preserved
// import { ListItem } from "@mui/material";

const shouldForwardProp = (prop) => prop !== "isactive";

// Using div instead of MUI ListItem - preserves all styling and behavior
const StyledListItem = styled.div.withConfig({
  shouldForwardProp,
})(({ isactive }) => ({
  backgroundColor: isactive ? "#BFD7ED" : "none",
  color: isactive ? "#000" : "none",
  padding: "8px 16px", // Standard list item padding
  cursor: "pointer",
  "&:hover": {
    backgroundColor: "#e3eff7",
    color: "#000",
  },
}));

export { StyledListItem };
