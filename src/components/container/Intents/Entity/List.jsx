import React from "react";
import { Card, List, Space, Tag, Typography, Button, Avatar } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { TbMessageCheck } from "react-icons/tb";

const { Title, Text } = Typography;

// Dummy data for demonstration
const dummyEntities = [
  {
    id: 1,
    name: "Entity 1",
    description: "This is the first entity.",
    values: ["Value 1", "Value 2", "Value 3", "Value 4"],
  },
  {
    id: 2,
    name: "Entity 2",
    description: "This is the second entity.",
    values: ["Value A", "Value B"],
  },
  {
    id: 3,
    name: "Entity 3",
    description: "This is the third entity.",
    values: ["Alpha", "Beta", "Gamma", "Delta", "Epsilon"],
  },
];

const EntityList = ({
  entities = dummyEntities,
  startEditingEntity,
  deleteEntity,
}) => {
  const handleEdit = (entity) => {
    console.log("Editing entity:", entity);
    if (startEditingEntity) startEditingEntity(entity);
  };

  const handleDelete = (id) => {
    console.log("Deleting entity with ID:", id);
    if (deleteEntity) deleteEntity(id);
  };

  return (
    <Card
      style={{
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
      }}
      title={
        <div className="flex justify-left items-center">
          <Space>
            <Avatar
              style={{ backgroundColor: "#d6336c" }}
              icon={<TbMessageCheck />}
            />
            <Title level={4}> Entities List</Title>
          </Space>
        </div>
      }
    >
      <List
        className="thin-scrollbar"
        style={{ maxHeight: "50vh", overflowY: "auto" }}
        bordered={false}
        dataSource={entities}
        renderItem={(entity) => (
          <Card
            hoverable
            size="small"
            style={{
              width: "100%",
              marginBottom: 16,
              backgroundColor: "#ebfbee",
            }}
          >
            <List.Item
              style={{
                padding: 16,
                borderRadius: 8,
                backgroundColor: "#fafafa",
                marginBottom: 8,
              }}
              actions={[
                <Button
                  type="link"
                  icon={<EditOutlined />}
                  onClick={() => handleEdit(entity)}
                  style={{ color: "#1890ff" }}
                />,
                <Button
                  type="link"
                  icon={<DeleteOutlined />}
                  onClick={() => handleDelete(entity.id)}
                  danger
                />,
              ]}
            >
              <div>
                <Text strong style={{ fontSize: 16 }}>
                  {entity.name}
                </Text>
                <div style={{ marginTop: 4 }}>
                  <Text type="secondary" style={{ fontSize: 14 }}>
                    {entity.description}
                  </Text>
                </div>
                <div style={{ marginTop: 8 }}>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    Values:
                  </Text>
                  <Space wrap style={{ marginTop: 4 }}>
                    {entity.values.slice(0, 3).map((value, i) => (
                      <Tag
                        key={i}
                        style={{
                          backgroundColor: "#f5f5f5",
                          borderRadius: 4,
                          fontSize: 12,
                        }}
                      >
                        {value}
                      </Tag>
                    ))}
                    {entity.values.length > 3 && (
                      <Tag
                        style={{
                          backgroundColor: "#e6f7ff",
                          borderRadius: 4,
                          fontSize: 12,
                          color: "#1890ff",
                        }}
                      >
                        +{entity.values.length - 3} more
                      </Tag>
                    )}
                  </Space>
                </div>
              </div>
            </List.Item>
          </Card>
        )}
        locale={{
          emptyText: (
            <Text type="secondary" style={{ fontSize: 14 }}>
              No entities configured yet. Add your first entity above.
            </Text>
          ),
        }}
      />
    </Card>
  );
};

export default EntityList;
