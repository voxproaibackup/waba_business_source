import { useState, useEffect } from "react";
import { ExpiryTag } from "../../../common/styles/GlobalStyles";
import dayjs from "dayjs";
import { Progress, Popover } from "antd";
import styled, { keyframes, css } from "styled-components";

const shake = keyframes`
  0% { transform: translateX(0); }
  25% { transform: translateX(-2px); }
  50% { transform: translateX(2px); }
  75% { transform: translateX(-2px); }
  100% { transform: translateX(0); }
`;

const ProgressWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  ${(props) =>
    props.isExpired &&
    css`
      animation: ${shake} 0.5s infinite alternate; // Shake effect when expired
      filter: drop-shadow(0px 0px 10px red); // Glow effect when expired
    `}
`;

const ExpirationTag = ({ expirationTimestamp, addExpired }) => {
  const expirationDate = dayjs.unix(expirationTimestamp);

  const [isExpired, setIsExpired] = useState(expirationDate.isBefore(dayjs()));
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (!expirationTimestamp) return;

    const endTime = dayjs(expirationTimestamp);
    const startTime = dayjs();
    const totalDuration = endTime.diff(startTime, "seconds");

    const updateProgress = () => {
      const remainingTime = endTime.diff(dayjs(), "seconds");
      const percentage = (remainingTime / totalDuration) * 100;
      setProgress(Math.max(0, percentage));
    };

    updateProgress();
    const interval = setInterval(updateProgress, 1000);

    return () => clearInterval(interval);
  }, [expirationTimestamp]);

  useEffect(() => {
    addExpired(isExpired);
  }, [isExpired]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsExpired(expirationDate.isBefore(dayjs()));
    }, 1000);

    return () => clearInterval(interval);
  }, [expirationTimestamp]);

  return (
    <>
      <Popover
        content={
          isExpired
            ? "⚠️ Already Expired"
            : `🕒 Available until: ${expirationDate.format(
                "DD-MM-YYYY hh:mm:ss A"
              )}`
        }
        title="Expiration Info"
      >
        <ExpiryTag isexpired={isExpired} style={{ cursor: "pointer" }}>
          {isExpired ? "⚠️ Expired" : " 🕒 Active"}-{" "}
          {expirationDate.format("hh:mm:ss A")}
        </ExpiryTag>
      </Popover>
      {/* <Progress type="circle" size={40} percent={Math.round(progress)} /> */}
    </>
  );
};

export default ExpirationTag;

// import React, { useState, useEffect } from "react";
// import { Flex, Progress } from "antd";
// import dayjs from "dayjs";
// import styled, { keyframes, css } from "styled-components";

// // Shake animation for expired progress bar
// const shake = keyframes`
//   0%, 100% { transform: translateX(0); }
//   25% { transform: translateX(-2px); }
//   50% { transform: translateX(2px); }
//   75% { transform: translateX(-2px); }
// `;

// const ExpiredProgress = styled(Progress)`
//   ${(props) =>
//     props.isExpired &&
//     css`
//       animation: ${shake} 0.3s ease-in-out infinite;
//     `}
// `;

// const ExpirationTag = ({ expirationTimestamp, addExpired }) => {
//   const expirationDate = dayjs.unix(expirationTimestamp);
//   const [progress, setProgress] = useState(100);
//   const [isExpired, setIsExpired] = useState(false);
//   const [timeRemaining, setTimeRemaining] = useState("");

//   useEffect(() => {
//     if (!expirationTimestamp) return;

//     const endTime = expirationDate;
//     const startTime = dayjs();
//     const totalDuration = endTime.diff(startTime, "seconds");

//     const updateProgress = () => {
//       const now = dayjs();
//       const remainingSeconds = endTime.diff(now, "seconds");

//       if (remainingSeconds <= 0) {
//         setIsExpired(true);
//         setProgress(0);
//         setTimeRemaining("Expired");
//         return;
//       }

//       const percentage = (remainingSeconds / totalDuration) * 100;
//       setProgress(Math.max(0, percentage));

//       const hours = Math.floor(remainingSeconds / 3600);
//       const minutes = Math.floor((remainingSeconds % 3600) / 60);
//       const seconds = remainingSeconds % 60;
//       setTimeRemaining(`${hours}h ${minutes}m ${seconds}s`);
//     };

//     updateProgress();
//     const interval = setInterval(updateProgress, 1000);

//     return () => clearInterval(interval);
//   }, [expirationTimestamp]);

//   const getProgressColor = () => {
//     if (isExpired) return "#ff4d4f";
//     if (progress > 50) return "#52c41a";
//     if (progress > 20) return "#faad14";
//     return "#ff4d4f";
//   };

//   return (
//     <Flex gap="small" wrap align="center">
//       <ExpiredProgress
//         type="circle"
//         size={40}
//         percent={Math.round(progress)}
//         strokeColor={getProgressColor()}
//         isExpired={isExpired}
//         status={isExpired ? "exception" : undefined}
//       />
//       <span>
//         <strong>{isExpired ? "⚠️ Expired" : "🕒 Time Left:"} </strong>
//         {expirationDate.format("DD-MM-YYYY hh:mm:ss A")} <br />
//         {!isExpired && <strong>{timeRemaining}</strong>}
//       </span>
//     </Flex>
//   );
// };

// export default ExpirationTag;
