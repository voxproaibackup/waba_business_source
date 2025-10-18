// import React, { useEffect, useState } from "react";
// import {
//   Button,
//   Input,
//   Tag,
//   Card,
//   Space,
//   Typography,
//   Avatar,
//   List,
//   Tooltip,
//   Modal,
//   Form,
//   Popconfirm,
// } from "antd";
// import { PlusOutlined, EditFilled, DeleteFilled } from "@ant-design/icons";
// import { GiPointing } from "react-icons/gi";
// import TriggerKeyword from "./KeyWordMapping";
// const dataFlow = [
//   {
//     key: "1",
//     keywords: ["Hi", "hello", "👏"],
//     reply: ["Text-Welcome msg", "Image-wati_logo.png"],
//   },
//   {
//     key: "2",
//     keywords: ["Talk to Sales", "sales"],
//     reply: [
//       "Text-Route to Sales",
//       "Send Notification-#Sales",
//       "Assign to Operator-Sales",
//     ],
//   },
//   {
//     key: "3",
//     keywords: ["#unsubscribe", "unsubscribe"],
//     reply: ["Text-#unsubscribe", "Contact Attributes-#unsubscribe"],
//   },
//   {
//     key: "4",
//     keywords: ["1", "opening hour", "hour", "opening time"],
//     reply: ["Text-Opening hour"],
//   },
// ];
// const { Title, Text } = Typography;

// const KeywordActionList = () => {
//   const [initialData, setInitialData] = useState(dataFlow);
//   const [view, setView] = useState("list");
//   const [data, setData] = useState(initialData);
//   const [editingIntent, setEditingIntent] = useState(null);
//   const [editData, setEditData] = useState("");
//   const [form] = Form.useForm();
//   console.log(initialData, data, "datatatatata");
//   const deleteIntent = (key) => {
//     setData(data.filter((item) => item.key !== key));
//   };

//   const startEditingIntent = (intent) => {
//     setView("triger");
//     setEditData(intent);
//   };
//   useEffect(() => {
//     setData(initialData);
//   }, [initialData]);
//   const saveEdit = () => {
//     form
//       .validateFields()
//       .then((values) => {
//         const updatedData = data.map((item) => {
//           if (item.key === editingIntent.key) {
//             return {
//               ...item,
//               keywords: values.keywords.split(",").map((k) => k.trim()),
//             };
//           }
//           return item;
//         });
//         setData(updatedData);
//         setEditingIntent(null);
//         form.resetFields();
//       })
//       .catch((error) => {
//         console.error("Validation failed:", error);
//       });
//   };

//   return view === "list" ? (
//     <div className="p-0 bg-gray-100 flex flex-col">
//       <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2 gap-4 p-2">
//         <div className="flex items-center gap-3">
//           <div className="p-3 bg-gradient-to-r from-green-800 to-green-900 rounded-xl shadow-lg">
//             <GiPointing className="h-6 w-6 text-white" />
//           </div>
//           <div>
//             <h3 className="text-2xl font-bold text-green-800">
//               Intents Action List
//             </h3>
//             <p className="text-gray-600 text-sm">Manage your Intent actions</p>
//           </div>
//         </div>
//         <Button
//           type="primary"
//           size="large"
//           icon={<PlusOutlined size={18} />}
//           onClick={() => setView("triger")}
//           className="bg-gradient-to-r from-green-800 to-green-900 border-none hover:from-blue-600 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl h-12 px-6"
//         >
//           Add Intent Action
//         </Button>
//       </div>

//       <div className=" rounded-lg  p-2 flex-1 overflow-hidden">
//         <List
//           className="max-h-[420px] overflow-y-auto px-1 thin-chat-scrollbar"
//           dataSource={data}
//           renderItem={(intent) => (
//             <Card
//               hoverable
//               size="small"
//               style={{ marginBottom: 16 }}
//               className="hover:shadow-lg border border-gray-100 rounded-md"
//             >
//               <List.Item
//                 className="flex justify-between items-start"
//                 actions={[
//                   <Tooltip title="Edit" key="edit">
//                     <Avatar
//                       size="default"
//                       icon={<EditFilled />}
//                       className="bg-blue-600 cursor-pointer hover:scale-110 transition-transform"
//                       onClick={() => startEditingIntent(intent)}
//                     />
//                   </Tooltip>,
//                   <Popconfirm
//                     title="Are you sure you want to delete this Intent action?"
//                     onConfirm={() => deleteIntent(intent.key)}
//                     okText="Yes"
//                     cancelText="No"
//                     placement="topRight"
//                   >
//                     <Avatar
//                       size="default"
//                       icon={<DeleteFilled />}
//                       className="bg-red-600 cursor-pointer hover:scale-110 transition-transform"
//                     />
//                   </Popconfirm>,
//                 ]}
//               >
//                 <div>
//                   <Text strong className="text-gray-800">
//                     🔢 Intent: {intent.key}
//                   </Text>
//                   <div className="mt-2">
//                     <Text type="secondary" className="text-sm">
//                       📝 Keywords:
//                     </Text>
//                     <Space wrap className="mt-1 ml-2">
//                       {intent.keywords.map((kw, i) => (
//                         <Tag key={i} color="blue">
//                           {kw}
//                         </Tag>
//                       ))}
//                     </Space>
//                   </div>
//                   <div className="mt-2">
//                     <Text type="secondary" className="text-sm">
//                       💬 Reply:
//                     </Text>
//                     <Space wrap className="mt-1 ml-2">
//                       {intent.reply.map((r, i) => (
//                         <Tag key={i} color="green">
//                           {r}
//                         </Tag>
//                       ))}
//                     </Space>
//                   </div>
//                 </div>
//               </List.Item>
//             </Card>
//           )}
//           locale={{
//             emptyText:
//               "📭 No intents configured yet. Add your first intent above.",
//           }}
//         />
//       </div>

//       {/* Edit Modal */}
//       {editingIntent && (
//         <Modal
//           title={
//             <span className="text-lg font-semibold">
//               ✏️ Edit Keyword Action
//             </span>
//           }
//           open={!!editingIntent}
//           onOk={saveEdit}
//           onCancel={() => {
//             setEditingIntent(null);
//             form.resetFields();
//           }}
//           okText="Save"
//           cancelText="Cancel"
//           okButtonProps={{
//             className: "bg-blue-600 hover:bg-blue-700 border-none m-2",
//           }}
//           cancelButtonProps={{
//             className: "bg-gray-100 hover:bg-gray-200 m-2",
//           }}
//         >
//           <Form form={form} layout="vertical" className="p-3">
//             <Form.Item
//               name="keywords"
//               label="Keywords"
//               rules={[
//                 {
//                   required: true,
//                   message: "Please enter keywords, separated by commas",
//                 },
//               ]}
//             >
//               <Input placeholder="e.g., Hi, hello, 👏" />
//             </Form.Item>
//           </Form>
//         </Modal>
//       )}
//     </div>
//   ) : (
//     <TriggerKeyword
//       setView={setView}
//       editData={editData}
//       setInitialData={setInitialData}
//     />
//   );
// };

// export default KeywordActionList;
import React, { useEffect, useState } from "react";
import {
  Button,
  Input,
  Tag,
  Card,
  Space,
  Typography,
  Avatar,
  List,
  Tooltip,
  Modal,
  Form,
  Popconfirm,
  message,
  Spin,
  Switch,
} from "antd";
import {
  PlusOutlined,
  EditFilled,
  DeleteFilled,
  BulbFilled,
  LoadingOutlined,
} from "@ant-design/icons";
import { GiPointing } from "react-icons/gi";
import TriggerKeyword from "./KeyWordMapping";
import axios from "axios";

const { Title, Text } = Typography;

const KeywordActionList = () => {
  const [view, setView] = useState("list");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingIntent, setEditingIntent] = useState(null);
  const [editData, setEditData] = useState(null);
  const [form] = Form.useForm();

  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem('token');

  // Fetch intents (automation rules) from backend
  const fetchRules = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API_URL}/intents?page=1&limit=100`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      console.log('🔍 Fetching intents:', response.data);

      if (response.data.success) {
        // Transform backend data to match UI format
        const transformedData = response.data.data.map((intent) => {
          // Extract keywords from keywords array
          const keywords = intent.keywords?.map(k => k.keyword) || [];

          // Extract replies
          const reply = intent.replies?.map(r => {
            if (r.reply_type === 'text') {
              return `Text-${r.content}`;
            } else if (r.reply_type === 'image') {
              return `Image-${r.media_url}`;
            } else if (r.reply_type === 'template') {
              return `Template-${r.template_id}`;
            }
            return `${r.reply_type}-${r.content}`;
          }) || [];

          return {
            key: intent.id.toString(),
            id: intent.id,
            intent_id: intent.intent_id || intent.id,
            name: intent.name || intent.intent_name,
            description: intent.description,
            is_active: intent.is_active || intent.intent_status,
            priority: intent.priority,
            trigger_conditions: intent.trigger_conditions,
            actions: intent.actions,
            keywords: keywords,
            reply: reply,
            keywords_full: intent.keywords, // Keep full keyword objects for editing
            replies_full: intent.replies // Keep full reply objects for editing
          };
        });

        console.log('✅ Transformed data:', transformedData);
        setData(transformedData);
      }
    } catch (error) {
      console.error('💥 Error fetching intents:', error);
      message.error('Failed to load intents');
    } finally {
      setLoading(false);
    }
  };

  // Delete intent
  const deleteIntent = async (id) => {
    try {
      const response = await axios.delete(
        `${API_URL}/intents/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success) {
        message.success('Intent deleted successfully');
        fetchRules(); // Refresh list
      }
    } catch (error) {
      console.error('Error deleting intent:', error);
      message.error('Failed to delete intent');
    }
  };

  // Toggle active status
  const toggleActive = async (id, currentStatus) => {
    try {
      const response = await axios.put(
        `${API_URL}/intents/${id}`,
        { is_active: currentStatus ? 0 : 1 },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success) {
        message.success(`Rule ${currentStatus ? 'deactivated' : 'activated'} successfully`);
        fetchRules(); // Refresh list
      }
    } catch (error) {
      console.error('Error toggling rule status:', error);
      message.error('Failed to update rule status');
    }
  };

  const startEditingIntent = (intent) => {
    console.log('🖊️ Starting edit with intent:', intent);
    console.log('🔑 Intent keywords:', intent.keywords);
    console.log('💬 Intent replies:', intent.reply);
    setView("triger");
    setEditData(intent);
  };

  useEffect(() => {
    fetchRules();
  }, []);

  const saveEdit = () => {
    form
      .validateFields()
      .then((values) => {
        const updatedData = data.map((item) => {
          if (item.key === editingIntent.key) {
            return {
              ...item,
              keywords: values.keywords.split(",").map((k) => k.trim()),
            };
          }
          return item;
        });
        setData(updatedData);
        setEditingIntent(null);
        form.resetFields();
      })
      .catch((error) => {
        console.error("Validation failed:", error);
      });
  };

  // Handle successful creation/update from TriggerKeyword component
  const handleRuleSaved = () => {
    console.log('🔄 handleRuleSaved called - refreshing intent list');
    setView("list");
    fetchRules();
  };

  return view === "list" ? (
    <div className="flex flex-col">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2 gap-4 p-2">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-r from-green-800 to-green-900 rounded-xl shadow-lg">
            <GiPointing className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-green-800">
              Intents Action List
            </h3>
            <p className="text-gray-600 text-sm">Manage your Intent actions</p>
          </div>
        </div>
        <Button
          type="primary"
          size="large"
          icon={<PlusOutlined size={18} />}
          onClick={() => {
            setEditData("");
            setView("triger");
          }}
          className="bg-gradient-to-r from-green-800 to-green-900 border-none hover:from-blue-600 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl h-12 px-6"
        >
          Add Intent Action
        </Button>
      </div>

      <div className=" rounded-lg  p-2 flex-1 overflow-hidden">
        {loading ? (
          <div className="flex justify-center items-center" style={{ minHeight: 300 }}>
            <Spin size="large" tip="Loading automation rules..." />
          </div>
        ) : (
          <List
            className="max-h-[420px] overflow-y-auto px-1 thin-chat-scrollbar"
            dataSource={data}
            renderItem={(intent) => (
              <Card
                hoverable
                size="small"
                style={{ marginBottom: 10 }}
                className="hover:shadow-lg rounded-md  bg-white shadow-lg"
              >
                <List.Item
                  className="flex justify-between items-start"
                  actions={[
                    <Tooltip title={parseInt(intent.is_active) === 1 ? "Active" : "Inactive"} key="status">
                      <Switch
                        checked={parseInt(intent.is_active) === 1}
                        onChange={() => toggleActive(intent.id, parseInt(intent.is_active))}
                        checkedChildren="ON"
                        unCheckedChildren="OFF"
                      />
                    </Tooltip>,
                    <Tooltip title="Edit" key="edit">
                      <Avatar
                        size="default"
                        icon={<EditFilled />}
                        className="bg-gradient-to-r from-green-900 to-green-700 cursor-pointer hover:scale-110 transition-transform"
                        onClick={() => startEditingIntent(intent)}
                      />
                    </Tooltip>,
                    <Popconfirm
                      title="Are you sure you want to delete this Intent action?"
                      onConfirm={() => deleteIntent(intent.id)}
                      okText="Yes"
                      cancelText="No"
                      placement="topRight"
                    >
                      <Avatar
                        size="default"
                        icon={<DeleteFilled />}
                        className="bg-gradient-to-r from-red-700 to-red-900 cursor-pointer hover:scale-110 transition-transform"
                      />
                    </Popconfirm>,
                  ]}
                >
                  <div>
                    <div className="flex items-center space-x-2">
                      <div className="p-1 bg-gradient-to-r from-orange-600 to-red-700 rounded-xl shadow-lg">
                        <BulbFilled className="text-white text-lg" />
                      </div>
                      <div>
                        <Text className="text-lg font-bold bg-gradient-to-r from-green-900 to-green-900 bg-clip-text text-transparent">
                          {intent.name}
                        </Text>
                        {intent.description && (
                          <div>
                            <Text className="text-xs text-gray-500">{intent.description}</Text>
                          </div>
                        )}
                      </div>
                    </div>
                  <div className="mt-1">
                    <div className="flex items-center space-x-2 mb-3">
                      <Text className="font-semibold text-slate-900 text-sm uppercase tracking-wide">
                        Keywords
                      </Text>
                      <div className="flex-1 h-px bg-gradient-to-r from-cyan-900/50 to-transparent" />
                    </div>
                    <Space wrap className="mt-1 ml-2">
                      {intent.keywords.map((kw, i) => (
                        <Tag
                          key={i}
                          className={`
                      px-3 py-1 border-0 rounded-full font-medium text-sm
                      bg-gradient-to-r from-green-100 to-green-200 text-green-800 border border-green-300

                    `}
                        >
                          {kw}
                        </Tag>
                      ))}
                    </Space>
                  </div>
                  <div className="mt-1">
                    <div className="flex items-center space-x-2 mb-3">
                      <Text className="font-semibold text-slate-900 text-sm uppercase tracking-wide">
                        Replys
                      </Text>
                      <div className="flex-1 h-px bg-gradient-to-r from-cyan-900/50 to-transparent" />
                    </div>
                    <Space wrap className="mt-0 ml-2">
                      {intent.reply.map((r, i) => (
                        <Tag
                          key={i}
                          className={`
                      px-3 py-1.5 border-0 rounded-full font-medium text-sm
                      bg-gradient-to-r from-green-100 to-green-200 text-green-800 border border-green-300

                    `}
                        >
                          {r}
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
                "📭 No intents configured yet. Add your first intent above.",
            }}
          />
        )}
      </div>

      {/* Edit Modal */}
      {editingIntent && (
        <Modal
          title={
            <span className="text-lg font-semibold">
              ✏️ Edit Keyword Action
            </span>
          }
          open={!!editingIntent}
          onOk={saveEdit}
          onCancel={() => {
            setEditingIntent(null);
            form.resetFields();
          }}
          okText="Save"
          cancelText="Cancel"
          okButtonProps={{
            className: "bg-blue-600 hover:bg-blue-700 border-none m-2",
          }}
          cancelButtonProps={{
            className: "bg-gray-100 hover:bg-gray-200 m-2",
          }}
        >
          <Form form={form} layout="vertical" className="p-3">
            <Form.Item
              name="keywords"
              label="Keywords"
              rules={[
                {
                  required: true,
                  message: "Please enter keywords, separated by commas",
                },
              ]}
            >
              <Input placeholder="e.g., Hi, hello, 👏" />
            </Form.Item>
          </Form>
        </Modal>
      )}
    </div>
  ) : (
    <TriggerKeyword
      setView={setView}
      editData={editData}
      onSave={handleRuleSaved}
    />
  );
};

export default KeywordActionList;
