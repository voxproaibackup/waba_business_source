import { isRejectedWithValue } from "@reduxjs/toolkit";
import { setError } from "../../actions/errorSlice/errorSlice";
const tokenMiddleware =
  ({ dispatch }) =>
  (next) =>
  (action) => {
    if (isRejectedWithValue(action)) {
      console.log(action, "action");
      let errorMessage;

      // Handle different error response structures
      const payload = action.payload;

      // Check for CodeIgniter error object (title, type, code, message, file, line, trace)
      if (payload && typeof payload === 'object' && payload.message) {
        errorMessage = payload.message;
      }
      // Check for Message field (capitalized)
      else if (typeof payload?.Message === "string") {
        errorMessage = payload.Message || "Unknown Error";
      }
      // Check if Message is an object with nested values
      else if (
        typeof payload?.Message === "object" &&
        payload.Message !== null
      ) {
        errorMessage = Object.values(payload.Message)[0];
      }
      // Fallback to generic error
      else {
        errorMessage = "Unknown Error";
      }
      dispatch(
        setError({ msg: errorMessage, severity: "error", description: "" })
      );
      if (errorMessage.message == "Invalid parameter") {
        dispatch(
          setError({
            msg: "Invalid parameter",
            severity: "error",
            description: "",
          })
        );
      } else {
        dispatch(
          setError({ msg: errorMessage, severity: "error", description: "" })
        );
        if (
          errorMessage === "Token is blocked" ||
          errorMessage === "Expired token" ||
          errorMessage === "Signature verification failed"
        ) {
          localStorage.removeItem("token");
          window.location.href = "/";
          return;
        }
      }
    }
    return next(action);
  };

export default tokenMiddleware;
