import React from "react";
import dayjs from "dayjs";

const MessageDate = ({ timestamp }) => {
  const messageDate = dayjs.unix(timestamp);
  const today = dayjs();
  const oneWeekAgo = today.subtract(7, "day");

  let formattedDate = "";
  if (messageDate.isSame(today, "day")) {
    formattedDate = "Today";
  } else if (messageDate.isAfter(oneWeekAgo)) {
    formattedDate = messageDate.format("dddd");
  } else {
    formattedDate = messageDate.format("DD MMM YYYY");
  }

  return (
    <span
      style={{
        fontSize: "0.8rem",
        color: "#595959",
        backgroundColor: "#fff",
        padding: "5px 10px",
        borderRadius: "10px",
        fontWeight: "bold",
      }}
    >
      {formattedDate}
    </span>
  );
};

export default MessageDate;
