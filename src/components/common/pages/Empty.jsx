import React from "react";
import { Empty, Flex, Typography } from "antd";
export default function EmptyPage({ description }) {
  return (
    <Flex justify="center" align="center" style={{ marginTop: "40px" }}>
      {/* <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          backgroundColor: "#f0f2f5",
        }}
      >
        <Empty
          image="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/120px-WhatsApp.svg.png"
          imageStyle={{ height: "100%" }}
          description={
            <span style={{ fontSize: "16px", color: "#54656f" }}>
              WhatsApp Web
              <br />
              Stay connected to your chats
            </span>
          }
        />
      </div> */}
      <Empty
        // image="/voxpro.ico"
        styles={{
          image: {
            height: 60,
          },
        }}
        description={
          <>
            <Typography.Title level={4}>It's empty here</Typography.Title>
            <Typography.Text>{description}</Typography.Text>
          </>
        }
      ></Empty>
    </Flex>
  );
}
