import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import weekday from "dayjs/plugin/weekday";
import isToday from "dayjs/plugin/isToday";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";

dayjs.extend(relativeTime);
dayjs.extend(weekday);
dayjs.extend(isToday);
dayjs.extend(isSameOrAfter);

// const daytimeFormat = (timestamp) => {
//   if (!timestamp) return "";

//   const messageDate = dayjs.unix(timestamp);
//   const today = dayjs();

//   if (messageDate.isToday()) {
//     return messageDate.format("hh:mm A");
//   } else if (messageDate.isSameOrAfter(today.subtract(6, "days"), "day")) {
//     return messageDate.format("dddd");
//   } else {
//     return messageDate.format("DD/MM/YYYY");
//   }
// };

const daytimeFormat = (timestamp) => {
  if (!timestamp) return "";

  const messageDate = isNaN(timestamp)
    ? dayjs(timestamp)
    : dayjs.unix(Number(timestamp));

  const today = dayjs();

  if (messageDate.isSame(today, "day")) {
    return messageDate.format("hh:mm A");
  } else if (messageDate.isAfter(today.subtract(6, "days"), "day")) {
    return messageDate.format("dddd");
  } else {
    return messageDate.format("DD/MM/YYYY");
  }
};

export { daytimeFormat };
