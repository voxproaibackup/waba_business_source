import React, { useState } from "react";
import { List, Card, Typography, Avatar, Space } from "antd";
import { UserOutlined, SearchOutlined } from "@ant-design/icons";
import {
  StyledInput,
  AgentCard,
  ScrollableList,
} from "../../../common/styles/GlobalStyles";
const { Text } = Typography;
const agentsData = [
  {
    id: 1,
    name: "agent1@gmail.com",
    avatar: "🧑‍💼",
    contacts: ["Jim Halpert", "Pam Beesly"],
  },
  {
    id: 2,
    name: "agent2@gmail.com",
    avatar: "🥸",
    contacts: ["Angela Martin", "Oscar Martinez"],
  },
  {
    id: 3,
    name: "agent3@gmail.com",
    avatar: "👩‍💼",
    contacts: ["Ben Wyatt", "Ron Swanson"],
  },
  {
    id: 4,
    name: "agent4@gmail.com",
    avatar: "👮‍♂️",
    contacts: ["Amy Santiago", "Rosa Diaz"],
  },
  {
    id: 5,
    name: "agent5@gmail.com",
    avatar: "🕵️‍♂️",
    contacts: ["Dr. Watson", "Inspector Lestrade"],
  },
  {
    id: 6,
    name: "agent6@gmail.com",
    avatar: "🤖",
    contacts: ["Pepper Potts", "Happy Hogan"],
  },
  {
    id: 7,
    name: "agent7@gmail.com",
    avatar: "🦇",
    contacts: ["Alfred Pennyworth", "Lucius Fox"],
  },
  {
    id: 8,
    name: "agent8@gmail.com",
    avatar: "👨‍🔬",
    contacts: ["Jesse Pinkman", "Saul Goodman"],
  },
  {
    id: 9,
    name: "agent9@gmail.com",
    avatar: "💻",
    contacts: ["Darlene Alderson", "Angela Moss"],
  },
  {
    id: 10,
    name: "agent10@gmail.com",
    avatar: "🗡️",
    contacts: ["Daenerys Targaryen", "Samwell Tarly"],
  },
];

const AgentList = ({ setSelectedAgent }) => {
  const [finalAgents, setFinalAgents] = useState(agentsData);

  const handleSearchChange = (e) => {
    const searchValue = e.target.value.toLowerCase();
    const filterAgents = agentsData.filter((agent) => {
      return agent?.name.toLowerCase().includes(searchValue);
    });
    setFinalAgents(filterAgents);
  };

  return (
    <Card
      title={
        <Space
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text style={{ color: "#fff", fontSize: "16px" }}>Agents</Text>
          <StyledInput
            placeholder="Search for Agents"
            prefix={<SearchOutlined />}
            onChange={handleSearchChange}
            style={{ width: "250px", borderRadius: "12px" }}
          />
        </Space>
      }
      headStyle={{ backgroundColor: "#23523d" }}
    >
      <ScrollableList>
        <List
          grid={{ gutter: 16, column: 1 }}
          dataSource={finalAgents}
          renderItem={(agent) => (
            <List.Item>
              <AgentCard
                onClick={() => setSelectedAgent(agent)}
                hoverable
                style={{
                  backgroundColor: "#f9f9f9",
                  border: "1px solid #e0e0e0",
                }}
              >
                <List.Item.Meta
                  avatar={
                    <Avatar
                      style={{ backgroundColor: "#1890ff" }}
                      icon={<UserOutlined />}
                    />
                  }
                  title={<Text strong>{agent.name}</Text>}
                  description={
                    <Text type="secondary">Click to view contacts</Text>
                  }
                />
              </AgentCard>
            </List.Item>
          )}
        />
      </ScrollableList>
    </Card>
  );
};

export default AgentList;
