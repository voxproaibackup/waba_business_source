import React, { useState, useEffect } from "react";
import {
  Card,
  List,
  Space,
  Tag,
  Typography,
  Button,
  Avatar,
  Popover,
  Tooltip,
  Checkbox,
  message,
  Spin,
  Badge
} from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  EditFilled,
  DeleteFilled,
  PlayCircleOutlined,
  BulbOutlined,
} from "@ant-design/icons";
import { TbMessageCheck } from "react-icons/tb";
import { MdOutlineReadMore } from "react-icons/md";
import { useLocation } from "react-router-dom";
import WhatsAppAPI from "../../../../services/api/whatsappAPI";
const { Title, Text } = Typography;

const IntentList = ({ handleCheckboxChange, isItemSelected, onEdit, refreshTrigger }) => {
  const [intents, setIntents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchIntents();
  }, [refreshTrigger]);

  const fetchIntents = async () => {
    try {
      setLoading(true);
      const response = await WhatsAppAPI.intents.getAll({
        page: 1,
        limit: 50
      });

      if (response.success) {
        setIntents(response.data);
      } else {
        message.error('Failed to fetch intents');
      }
    } catch (error) {
      console.error('Error fetching intents:', error);
      message.error('Failed to fetch intents');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (intentId) => {
    try {
      const response = await WhatsAppAPI.intents.delete(intentId);
      if (response.success) {
        message.success('Intent deleted successfully');
        fetchIntents(); // Refresh the list
      } else {
        message.error('Failed to delete intent');
      }
    } catch (error) {
      console.error('Error deleting intent:', error);
      message.error('Failed to delete intent');
    }
  };

  const handleTestIntent = async (intentId, intentName) => {
    try {
      const testMessage = prompt(`Enter a test message for "${intentName}":`);
      if (!testMessage) return;

      const response = await WhatsAppAPI.intents.testMatch(testMessage);
      if (response.success && response.data.has_match) {
        if (response.data.matched_intent.intent_id == intentId) {
          message.success(`✅ Message matched "${intentName}" successfully!`);
        } else {
          message.warning(`⚠️ Message matched "${response.data.matched_intent.intent_name}" instead`);
        }
      } else {
        message.info('❌ No intent matched this message');
      }
    } catch (error) {
      console.error('Error testing intent:', error);
      message.error('Failed to test intent');
    }
  };
  const location = useLocation();

  return (
    <>
      {location.pathname === "/intents" ? (
        <Card
          title={
            <div className="flex justify-left items-center">
              <Space>
                <Avatar
                  style={{ backgroundColor: "orange" }}
                  icon={<TbMessageCheck />}
                />
                <Typography> Intents List</Typography>
              </Space>
            </div>
          }
        >
          <Spin spinning={loading}>
            <List
              className="max-h-[350px] overflow-y-auto thin-chat-scrollbar"
              bordered={false}
              dataSource={intents}
              renderItem={(intent) => (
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
                  actions={[
                    <Tooltip title="Test Intent">
                      <Button
                        size="small"
                        type="default"
                        icon={<PlayCircleOutlined />}
                        onClick={() => handleTestIntent(intent.intent_id, intent.intent_name)}
                      />
                    </Tooltip>,
                    <Tooltip title="Edit Intent">
                      <Button
                        size="small"
                        type="primary"
                        icon={<EditOutlined />}
                        onClick={() => onEdit && onEdit(intent)}
                      />
                    </Tooltip>,
                    <Tooltip title="Delete Intent">
                      <Button
                        size="small"
                        type="primary"
                        icon={<DeleteOutlined />}
                        onClick={() => handleDelete(intent.intent_id)}
                        danger
                      />
                    </Tooltip>,
                  ]}
                >
                  <div>
                    <Space>
                      <BulbOutlined style={{ color: intent.intent_status === '1' ? '#52c41a' : '#d9d9d9' }} />
                      <Text strong>{intent.intent_name}</Text>
                      <Badge
                        count={intent.execution_count}
                        showZero
                        style={{ backgroundColor: '#52c41a' }}
                      />
                    </Space>
                    <div style={{ marginTop: 4 }}>
                      <Text type="secondary">{intent.description}</Text>
                    </div>
                    <div style={{ marginTop: 8 }}>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        Keywords:
                      </Text>
                      <Space wrap style={{ marginTop: 4, marginLeft: 5 }}>
                        {intent.keywords?.slice(0, 4).map((keyword, i) => (
                          <Tag color="blue" key={i}>
                            {keyword.keyword}
                          </Tag>
                        ))}
                        {intent.keywords?.length > 4 && (
                          <Tag color="default">+{intent.keywords.length - 4} more</Tag>
                        )}

                        {/* {intent.examples.length > 4 && (
                      <Popover
                        content={
                          <div>
                            {intent.examples.slice(4).map((example, index) => (
                              <Tag color="blue" key={index + 4}>
                                {example}
                              </Tag>
                            ))}
                          </div>
                        }
                        title={
                          <>
                            <Space>
                              <MdOutlineReadMore />
                              <Typography>More Examples</Typography>
                            </Space>
                          </>
                        }
                        trigger="hover"
                      >
                        <Tag style={{ cursor: "pointer" }} color="red">
                          +{intent.examples.length - 4} more
                        </Tag>
                      </Popover>
                    )} */}
                      </Space>
                    </div>
                  </div>
                </List.Item>
              </Card>
            )}
            locale={{
              emptyText:
                "No intents configured yet. Add your first intent above.",
            }}
          />
          </Spin>
        </Card>
      ) : (
        <List
          className="max-h-[350px] overflow-y-auto thin-chat-scrollbar p-4"
          bordered={false}
          dataSource={intents}
          renderItem={(intent) => (
            <Card
              hoverable
              size="small"
              style={{
                marginBottom: 16,
                // backgroundColor: "#ebfbee",
              }}
            >
              <List.Item
                className="flex justify-between items-start"
                actions={[
                  <Tooltip title="Edit" key="edit">
                    <Avatar
                      size="default"
                      icon={<EditFilled />}
                      className="bg-blue-600 cursor-pointer hover:scale-110 transition-transform"
                      onClick={() => startEditingIntent(intent)}
                    />
                  </Tooltip>,
                  <Tooltip title="Delete" key="delete">
                    <Avatar
                      size="default"
                      icon={<DeleteFilled />}
                      className="bg-red-600 cursor-pointer hover:scale-110 transition-transform"
                      onClick={() => deleteIntent(intent.id)}
                    />
                  </Tooltip>,
                ]}
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      checked={isItemSelected("intent", intent.id)}
                      onChange={(e) =>
                        handleCheckboxChange(
                          "intent",
                          intent.id,
                          e.target.checked
                        )
                      }
                      aria-label={`Select ${intent.name}`}
                    />
                    <span className="font-medium text-gray-800">
                      <Text strong>{intent.name}</Text>
                    </span>
                  </div>

                  <div style={{ marginTop: 4 }}>
                    <Text type="secondary">{intent.description}</Text>
                  </div>
                  <div style={{ marginTop: 8 }}>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      Examples:
                    </Text>
                    <Space wrap style={{ marginTop: 4, marginLeft: 5 }}>
                      {intent.examples.map((example, i) => (
                        <Tag color="blue" key={i}>
                          {example}
                        </Tag>
                      ))}
                    </Space>
                  </div>
                </div>
              </List.Item>
            </Card>
          )}
          locale={{
            emptyText:
              "No intents configured yet. Add your first intent above.",
          }}
        />
      )}
    </>
  );
};

export default IntentList;
