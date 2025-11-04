// import React, { useEffect, useState } from "react";
// import {
//   Button,
//   Input,
//   Radio,
//   Slider,
//   Tag,
//   Space,
//   Steps,
//   Typography,
//   message,
// } from "antd";
// import {
//   ArrowLeftOutlined,
//   CloseOutlined,
//   PlusOutlined,
// } from "@ant-design/icons";
// import ReplyMaterial from "../ReplyMaterial";

// const { Title } = Typography;

// const TriggerKeyword = ({ setView, editData, // setInitialData }) => {
//   const [step, setStep] = useState(0);
//   const [keywords, setKeywords] = useState(editData?.keywords || []);
//   const [newKeyword, setNewKeyword] = useState("");
//   const [selectedKeywords, setSelectedKeywords] = useState([]);
//   const [matchingMethod, setMatchingMethod] = useState("fuzzy");
//   const [fuzzyPercentage, setFuzzyPercentage] = useState(80);

//   const handleAddKeyword = () => {
//     if (newKeyword.trim()) {
//       setKeywords([...keywords, newKeyword.trim()]);
//       setNewKeyword("");
//     } else {
//       message.warning("Keyword cannot be empty");
//     }
//   };
//   const handleRemoveKeyword = (keywordToRemove) => {
//     setKeywords(keywords.filter((kw) => kw !== keywordToRemove));
//   };
//   const handleBack = () => {
//     if (step === 0) {
//       setView("list");
//     } else {
//       setStep(step - 1);
//     }
//   };

//   const handleNextStep = () => {
//     // setInitialData((prev) =>
//       prev.map((item) =>
//         item.key === editData.key ? { ...item, ...editData, keywords } : item
//       )
//     );
//     setStep(step + 1);
//   };

//   const handleSaveChanges = () => {
//     console.log("Saving changes...", {
//       keywords,
//       matchingMethod,
//       fuzzyPercentage,
//     });
//   };
//   useEffect(() => {
//     if (editData) {
//       const output = editData?.reply?.map((input) => {
//         const [type, id] = input.split("-");
//         return {
//           type: type.toLowerCase(),
//           id: id.trim(),
//         };
//       });
//       setSelectedKeywords((prev) => [...prev, ...output]);
//     }
//   }, [editData]);
//   useEffect(() => {
//     const data = selectedKeywords.map((e) => {
//       return `${e.type}-${e.id}`;
//     });
//     // setInitialData((prev) =>
//       prev.map((item) =>
//         item.key === editData.key
//           ? { ...item, ...editData, keywords, reply: [...data] }
//           : item
//       )
//     );
//   }, [selectedKeywords]);
//   console.log(selectedKeywords, "key");
//   return (
//     <>
//       <Button
//         onClick={handleBack}
//         className="mb-6 text-teal-600 hover:text-teal-800"
//       >
//         🔙 Back to List
//       </Button>
//       <div className="p-5 md:p-2 bg-white rounded-lg shadow-sm max-w-4xl mx-auto">
//         {/* Step Indicator */}
//         <div className="mb-10">
//           <Steps
//             current={step}
//             size="small"
//             className="site-navigation-steps"
//             items={[
//               {
//                 title: (
//                   <span
//                     className={`font-medium ${
//                       step === 0 ? "text-teal-600" : "text-gray-600"
//                     }`}
//                   >
//                     Mapping Intent
//                   </span>
//                 ),
//                 icon: (
//                   <div
//                     className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold ${
//                       step === 0
//                         ? "bg-teal-600 text-white"
//                         : "bg-gray-300 text-gray-700"
//                     }`}
//                   >
//                     1
//                   </div>
//                 ),
//               },
//               {
//                 title: (
//                   <span
//                     className={`font-medium ${
//                       step === 1 ? "text-teal-600" : "text-gray-600"
//                     }`}
//                   >
//                     Reply Action
//                   </span>
//                 ),
//                 icon: (
//                   <div
//                     className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold ${
//                       step === 1
//                         ? "bg-teal-600 text-white"
//                         : "bg-gray-300 text-gray-700"
//                     }`}
//                   >
//                     2
//                   </div>
//                 ),
//               },
//             ]}
//           />
//         </div>

//         {step === 0 && (
//           <>
//             <div className="mb-10">
//               <Title level={5} className="!mb-4">
//                 Map Intents
//               </Title>
//               <Space.Compact className="w-full max-w-md mb-5">
//                 <Input
//                   placeholder="Enter a keyword"
//                   value={newKeyword}
//                   onChange={(e) => setNewKeyword(e.target.value)}
//                   onPressEnter={handleAddKeyword}
//                   className="rounded-l-full"
//                 />
//                 <Button
//                   type="primary"
//                   icon={<PlusOutlined />}
//                   onClick={handleAddKeyword}
//                   className="bg-teal-600 hover:bg-teal-700 rounded-r-full"
//                 >
//                   Add
//                 </Button>
//               </Space.Compact>
//               <div className="flex flex-wrap gap-2 mb-4">
//                 {keywords.map((keyword, index) => (
//                   <Tag
//                     key={index}
//                     closable
//                     onClose={() => handleRemoveKeyword(keyword)}
//                     closeIcon={
//                       <CloseOutlined className="text-gray-500 hover:text-gray-700" />
//                     }
//                     className="bg-teal-50 border border-teal-100 text-teal-700 font-medium px-3 py-1 rounded-full"
//                   >
//                     {keyword}
//                   </Tag>
//                 ))}
//               </div>
//             </div>

//             <div className="flex flex-col md:flex-row gap-4 justify-end">
//               <Button
//                 type="default"
//                 onClick={handleSaveChanges}
//                 className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6"
//               >
//                 Save Changes
//               </Button>
//               <Button
//                 type="primary"
//                 onClick={handleNextStep}
//                 className="bg-teal-600 hover:bg-teal-700 px-6"
//               >
//                 Next Step
//               </Button>
//             </div>
//           </>
//         )}

//         {/* Step 1: ReplyMaterial */}
//       </div>
//       {step === 1 && (
//         <>
//           <div className="flex flex-wrap gap-2 mb-4 mt-2 ">
//             {selectedKeywords?.map((key, i) => (
//               <Tag
//                 key={i}
//                 className="bg-orange-100 border border-orange-100 text-orange-700 font-medium px-3 py-1 rounded-full"
//               >
//                 <span className="font-semibold">
//                   {key?.type}: {key?.id}
//                 </span>
//               </Tag>
//             ))}
//           </div>
//           <div className="flex flex-col md:flex-row gap-4 justify-end">
//             <Button
//               type="primary"
//               onClick={() => {
//                 setView("list");
//               }}
//               className="bg-teal-600 hover:bg-teal-700 px-6"
//             >
//               {editData?.reply?.length > 0 ? "Update" : "Save"}
//             </Button>
//           </div>
//           <ReplyMaterial
//             setSelectedKeywords={setSelectedKeywords}
//             mapping={true}
//           />
//         </>
//       )}
//     </>
//   );
// };

// export default TriggerKeyword;
import React, { useEffect, useState } from "react";
import {
  Button,
  Input,
  Radio,
  Slider,
  Tag,
  Space,
  Steps,
  Typography,
  message,
  Card,
  Divider,
  Tooltip,
  Progress,
  Badge,
  Alert,
  Collapse,
  Switch,
  Select,
  AutoComplete,
  Avatar,
  Image,
} from "antd";
import {
  ArrowLeftOutlined,
  CloseOutlined,
  PlusOutlined,
  InfoCircleOutlined,
  SearchOutlined,
  ThunderboltOutlined,
  RobotOutlined,
  BulbOutlined,
  CheckCircleOutlined,
  SettingOutlined,
  TagsOutlined,
  MessageOutlined,
  FireOutlined,
  EyeOutlined,
  EditOutlined,
  FileImageOutlined,
  FileTextOutlined,
  FileOutlined,
} from "@ant-design/icons";
import ReplyMaterial from "../ReplyMaterial";
import axios from "axios";

const { Title, Text, Paragraph } = Typography;
const { Panel } = Collapse;
const { Option } = Select;

const TriggerKeyword = ({ setView, editData, onSave }) => {
  const [step, setStep] = useState(0);
  const [keywords, setKeywords] = useState(editData?.keywords || []);
  const [newKeyword, setNewKeyword] = useState("");
  const [selectedKeywords, setSelectedKeywords] = useState([]);
  const [ruleName, setRuleName] = useState(editData?.name || "");
  const [ruleDescription, setRuleDescription] = useState(editData?.description || "");
  const [matchingMethod, setMatchingMethod] = useState(
    editData?.matchingMethod || "contains"
  );
  const [fuzzyPercentage, setFuzzyPercentage] = useState(
    editData?.fuzzyPercentage || 80
  );
  const [priority, setPriority] = useState(editData?.priority || 5);
  const [isAdvancedMode, setIsAdvancedMode] = useState(false);
  const [keywordSuggestions, setKeywordSuggestions] = useState([
    "hello",
    "help",
    "support",
    "pricing",
    "features",
    "demo",
    "contact",
  ]);

  // Wrapper function to prevent duplicate reply selections
  const handleReplySelection = (newReplies) => {
    // If newReplies is an array (from setSelectedKeywords callback)
    if (Array.isArray(newReplies)) {
      setSelectedKeywords(newReplies);
      return;
    }

    // If it's a function that takes previous state (from setSelectedKeywords with callback)
    if (typeof newReplies === 'function') {
      setSelectedKeywords((prevReplies) => {
        const updatedReplies = newReplies(prevReplies);

        // Check for duplicates in the updated array
        const uniqueReplies = [];
        const seen = new Set();

        for (const reply of updatedReplies) {
          const key = `${reply.type}-${reply.id}`;
          if (!seen.has(key)) {
            seen.add(key);
            uniqueReplies.push(reply);
          } else {
            // Show warning only if we're actually filtering out a duplicate
            message.warning('Duplicate reply removed - this reply was already added');
          }
        }

        return uniqueReplies;
      });
      return;
    }
  };

  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem('token');
  const [isLoading, setIsLoading] = useState(false);

  // Generate a unique key for new entries
  const generateUniqueKey = () => {
    return `trigger-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  };

  const handleAddKeyword = () => {
    if (newKeyword.trim()) {
      if (keywords.includes(newKeyword.trim())) {
        message.warning("Keyword already exists");
        return;
      }
      setKeywords([...keywords, newKeyword.trim()]);
      setNewKeyword("");
      message.success("Keyword added successfully");
    } else {
      message.warning("Keyword cannot be empty");
    }
  };

  const handleRemoveKeyword = (keywordToRemove) => {
    setKeywords(keywords.filter((kw) => kw !== keywordToRemove));
    message.info("Keyword removed");
  };

  const handleBack = () => {
    if (step === 0) {
      setView("list");
    } else {
      setStep(step - 1);
    }
  };

  const handleNextStep = () => {
    if (keywords.length === 0) {
      message.error("Please add at least one keyword before proceeding");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      if (editData) {
        // Update existing entry
        // setInitialData((prev) =>
        //   prev.map((item) =>
        //     item.key === editData.key
        //       ? { ...item, keywords, matchingMethod, fuzzyPercentage }
        //       : item
        //   )
        // );
      }
      setStep(step + 1);
      setIsLoading(false);
    }, 800);
  };

  const handleSaveChanges = async () => {
    // Validate rule name and keywords
    if (!ruleName || ruleName.trim() === "") {
      message.error("Please enter a rule name");
      return;
    }

    if (keywords.length === 0) {
      message.error("Please add at least one keyword");
      return;
    }

    if (selectedKeywords.length === 0) {
      message.error("Please add at least one reply");
      return;
    }

    setIsLoading(true);

    try {
      // Prepare trigger_conditions with keywords embedded
      const triggerConditions = {
        keywords: keywords,
        match_type: matchingMethod
      };

      // Add fuzzy_threshold only if fuzzy matching is selected
      if (matchingMethod === 'fuzzy') {
        triggerConditions.fuzzy_threshold = fuzzyPercentage;
      }

      // Prepare actions based on selected keywords (replies)
      let actionsData = {};

      if (selectedKeywords.length > 0) {
        const firstReply = selectedKeywords[0];

        if (firstReply.type === 'text') {
          actionsData = {
            response_type: 'text',
            message: firstReply.id
          };
        } else if (firstReply.type === 'image') {
          actionsData = {
            response_type: 'media',
            media_url: firstReply.id,
            media_type: 'image'
          };
        } else if (firstReply.type === 'template') {
          actionsData = {
            response_type: 'template',
            template_id: firstReply.id
          };
        }
      } else {
        actionsData = {
          response_type: 'text',
          message: 'Thank you for your message.'
        };
      }

      const ruleData = {
        name: ruleName,
        description: ruleDescription,
        trigger_type: 'keyword',
        trigger_conditions: JSON.stringify(triggerConditions),
        actions: JSON.stringify(actionsData),
        is_active: 1,
        priority: priority
      };

      let response;
      // Transform ruleData to match intents API format
      const intentData = {
        name: ruleData.name,
        description: ruleData.description,
        keywords: keywords, // Already in array format
        replies: selectedKeywords.map((reply, index) => ({
          type: reply.type || 'text',
          content: reply.content || reply.id,
          delay: 0,
          order_index: index
        })),
        priority: ruleData.priority || 100,
        is_active: ruleData.is_active !== undefined ? ruleData.is_active : 1
      };

      console.log('💾 Saving intent:', intentData);

      if (editData && editData.id) {
        // Update existing intent
        response = await axios.put(
          `${API_URL}/intents/${editData.id}`,
          intentData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        );
      } else {
        // Create new intent
        response = await axios.post(
          `${API_URL}/intents`,
          intentData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        );
      }

      console.log('📥 Save response:', response.data);

      if (response.data.success) {
        message.success(editData ? 'Intent updated successfully' : 'Intent created successfully');

        // Call onSave callback if provided
        if (onSave) {
          onSave();
        } else {
          setView("list");
        }
      }
    } catch (error) {
      console.error('💥 Error saving intent:', error);
      console.error('Error details:', error.response?.data);
      message.error('Failed to save intent: ' + (error.response?.data?.messages?.error || error.message));
    } finally {
      setIsLoading(false);
    }
  };

  // Old code kept for fallback
  const handleSaveChangesOld = () => {
    setIsLoading(true);
    setTimeout(() => {
      if (editData) {
        // Update existing entry
       /*  // setInitialData((prev) =>
          prev.map((item) =>
            item.key === editData.key
              ? { ...item, keywords, matchingMethod, fuzzyPercentage }
              : item
          )
        ); */
      } else {
        // Create new entry
        const newEntry = {
          key: generateUniqueKey(),
          keywords,
          matchingMethod,
          fuzzyPercentage,
          reply: [],
        };
        // setInitialData((prev) => [...prev, newEntry]);
      }
      message.success("Changes saved successfully!");
      setIsLoading(false);
    }, 1000);
  };

  const handleFinalSave = async () => {
    console.log('🎯 handleFinalSave called - triggering actual save');
    // Call the actual API save function
    await handleSaveChanges();
  };

  const getMatchingMethodIcon = (method) => {
    switch (method) {
      case "exact":
        return <CheckCircleOutlined />;
      case "fuzzy":
        return <SearchOutlined />;
      case "ai":
        return <RobotOutlined />;
      default:
        return <SearchOutlined />;
    }
  };

  const getStepProgress = () => {
    return ((step + 1) / 2) * 100;
  };

  useEffect(() => {
    if (editData) {
      console.log('📝 Edit Data received:', editData);
      console.log('🔑 Keywords:', editData.keywords);
      console.log('💬 Reply:', editData.reply);

      // Update rule name and description
      setRuleName(editData.name || "");
      setRuleDescription(editData.description || "");
      setPriority(editData.priority || 5);

      // Parse trigger_conditions if it's a JSON string
      if (editData.trigger_conditions && typeof editData.trigger_conditions === 'string') {
        try {
          const conditions = JSON.parse(editData.trigger_conditions);
          if (conditions.keywords && Array.isArray(conditions.keywords)) {
            setKeywords(conditions.keywords);
          }
          if (conditions.match_type) {
            setMatchingMethod(conditions.match_type);
          }
          if (conditions.fuzzy_threshold) {
            setFuzzyPercentage(conditions.fuzzy_threshold);
          }
        } catch (e) {
          console.error('Failed to parse trigger_conditions:', e);
        }
      } else if (editData.keywords && Array.isArray(editData.keywords)) {
        console.log('✅ Setting keywords:', editData.keywords);
        setKeywords(editData.keywords);
      }

      // Parse actions if it's a JSON string
      if (editData.actions && typeof editData.actions === 'string') {
        try {
          const actions = JSON.parse(editData.actions);
          if (actions.message) {
            setSelectedKeywords([{ type: 'text', id: actions.message }]);
          } else if (actions.media_url) {
            setSelectedKeywords([{ type: 'image', id: actions.media_url }]);
          } else if (actions.template_id) {
            setSelectedKeywords([{ type: 'template', id: actions.template_id }]);
          }
        } catch (e) {
          console.error('Failed to parse actions:', e);
        }
      } else if (editData.reply && Array.isArray(editData.reply)) {
        console.log('✅ Parsing replies:', editData.reply);
        const output = editData.reply.map((input) => {
          const [type, id] = input.split("-");
          return {
            type: type.toLowerCase(),
            id: id.trim(),
          };
        });
        console.log('✅ Setting selectedKeywords:', output);
        setSelectedKeywords(output);
      }
    }
  }, [editData]);

  useEffect(() => {
    const data = selectedKeywords.map((e) => `${e.type}-${e.id}`);
    // Update handled by onSave callback instead of // setInitialData
  }, [selectedKeywords]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-2 md:p-5">
      {/* Header Section */}
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Button
              onClick={handleBack}
              icon={<ArrowLeftOutlined />}
              className="flex items-center space-x-2 border-0 shadow-md hover:shadow-lg transition-all duration-300 bg-white hover:bg-gray-50"
            >
              <span className="font-medium">Back to List</span>
            </Button>
            <div className="hidden md:block">
              <Badge count={keywords.length} showZero color="#10b981">
                <TagsOutlined className="text-2xl text-gray-600" />
              </Badge>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Progress
              percent={getStepProgress()}
              size="small"
              strokeColor="#10b981"
              className="w-24 hidden sm:block"
            />
            <Text className="text-sm text-gray-500 hidden sm:block">
              Step {step + 1} of 2
            </Text>
          </div>
        </div>

        {/* Main Content Card */}
        <Card
          className="shadow-2xl border-0 rounded-2xl overflow-hidden"
          styles={{ body: { padding: 0 } }}
        >
          <div className="p-5">
            {step === 0 && (
              <div className="max-w-4xl mx-auto space-y-8">
                {/* Rule Information Section */}
                <Card
                  title={
                    <div className="flex items-center space-x-2">
                      <BulbOutlined className="text-blue-600" />
                      <span>Rule Information</span>
                    </div>
                  }
                  className="border border-gray-200 rounded-xl shadow-sm"
                >
                  <div className="space-y-4">
                    <div>
                      <Text strong className="block mb-2 text-gray-700">
                        Rule Name <span className="text-red-500">*</span>
                      </Text>
                      <Input
                        value={ruleName}
                        onChange={(e) => setRuleName(e.target.value)}
                        placeholder="Enter a descriptive name for this automation rule"
                        size="large"
                        maxLength={100}
                        showCount
                      />
                    </div>
                    <div>
                      <Text strong className="block mb-2 text-gray-700">
                        Description
                      </Text>
                      <Input.TextArea
                        value={ruleDescription}
                        onChange={(e) => setRuleDescription(e.target.value)}
                        placeholder="Describe what this automation rule does"
                        size="large"
                        rows={3}
                        maxLength={500}
                        showCount
                      />
                    </div>
                    <div>
                      <Text strong className="block mb-2 text-gray-700">
                        Priority (1-10)
                      </Text>
                      <Slider
                        value={priority}
                        onChange={setPriority}
                        min={1}
                        max={10}
                        marks={{
                          1: 'Low',
                          5: 'Medium',
                          10: 'High'
                        }}
                      />
                      <Text type="secondary" className="text-xs">
                        Higher priority rules are executed first
                      </Text>
                    </div>
                  </div>
                </Card>

                {/* Keyword Management Section */}
                <Card
                  title={
                    <div className="flex items-center space-x-2">
                      <TagsOutlined className="text-teal-600" />
                      <span>Keyword Management</span>
                      <Badge count={keywords.length} showZero color="#10b981" />
                    </div>
                  }
                  className="border border-gray-200 rounded-xl shadow-sm"
                  extra={
                    <Tooltip title="Toggle advanced settings">
                      <Switch
                        checked={isAdvancedMode}
                        onChange={setIsAdvancedMode}
                        checkedChildren={<SettingOutlined />}
                        unCheckedChildren={<SettingOutlined />}
                      />
                    </Tooltip>
                  }
                >
                  <div className="space-y-6">
                    {/* Keyword Input */}
                    <div>
                      <Text strong className="block mb-3 text-gray-700">
                        Add Keywords
                      </Text>
                      <Space.Compact className="w-full max-w-lg">
                        <AutoComplete
                          value={newKeyword}
                          onChange={setNewKeyword}
                          onSelect={setNewKeyword}
                          options={keywordSuggestions.map((keyword) => ({
                            value: keyword,
                            label: (
                              <div className="flex items-center justify-between">
                                <span>{keyword}</span>
                                <Tag size="small" color="blue">
                                  Suggested
                                </Tag>
                              </div>
                            ),
                          }))}
                          placeholder="Type a keyword or select from suggestions"
                          className="flex-1"
                          size="large"
                          onKeyPress={(e) =>
                            e.key === "Enter" && handleAddKeyword()
                          }
                          filterOption={(inputValue, option) =>
                            option.value
                              .toLowerCase()
                              .includes(inputValue.toLowerCase())
                          }
                        />
                        <Button
                          type="primary"
                          icon={<PlusOutlined />}
                          onClick={handleAddKeyword}
                          size="large"
                          className="bg-gradient-to-r from-blue-800 to-blue-500 border-0 shadow-md hover:shadow-lg transition-all duration-300"
                        >
                          Add
                        </Button>
                      </Space.Compact>
                    </div>

                    {/* Keywords Display */}
                    {keywords.length > 0 && (
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <Text strong className="text-gray-700">
                            Active Keywords ({keywords.length})
                          </Text>
                          <Button
                            size="small"
                            type="text"
                            icon={<EyeOutlined />}
                            className="text-gray-500"
                          >
                            Preview
                          </Button>
                        </div>
                        <div className="flex flex-wrap gap-3 p-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 min-h-[80px]">
                          {keywords.map((keyword, index) => (
                            <Tag
                              key={index}
                              size="small"
                              closable
                              onClose={() => handleRemoveKeyword(keyword)}
                              closeIcon={
                                <CloseOutlined className="text-red-400 hover:text-red-600 ml-2" />
                              }
                              className="bg-gradient-to-r from-gray-150 to-gray-50 border border-green-900 text-teal-700 font-medium px-4 py-0 rounded-full text-sm hover:shadow-md transition-all duration-300 cursor-pointer"
                            >
                              <span className="flex items-center">
                                <FireOutlined className="mr-3 text-xs" />
                                {keyword}
                              </span>
                            </Tag>
                          ))}
                        </div>
                      </div>
                    )}
                    {keywords.length === 0 && (
                      <div className="w-full text-center py-4 text-gray-400">
                        No keywords added yet. Add some keywords to get started.
                      </div>
                    )}
                  </div>
                </Card>

                {/* Advanced Settings */}
                {isAdvancedMode && (
                  <Card
                    title={
                      <div className="flex items-center space-x-2">
                        <SettingOutlined className="text-blue-600" />
                        <span>Advanced Matching Settings</span>
                      </div>
                    }
                    className="border border-blue-200 rounded-xl shadow-sm"
                  >
                    <div className="space-y-6">
                      <div>
                        <Text strong className="block mb-3 text-gray-700">
                          Matching Method
                        </Text>
                        <Radio.Group
                          value={matchingMethod}
                          onChange={(e) => setMatchingMethod(e.target.value)}
                          className="w-full"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Card
                              size="small"
                              className={`cursor-pointer transition-all duration-300 ${
                                matchingMethod === "exact"
                                  ? "border-green-500 bg-green-50 shadow-lg"
                                  : "border-gray-200 hover:border-green-300"
                              }`}
                              onClick={() => setMatchingMethod("exact")}
                            >
                              <Radio value="exact" className="mb-2">
                                <div className="flex items-center space-x-2">
                                  <CheckCircleOutlined className="text-green-600" />
                                  <span className="font-medium">
                                    Exact Match
                                  </span>
                                </div>
                              </Radio>
                              <Text type="secondary" className="text-xs block">
                                Precise keyword matching
                              </Text>
                            </Card>

                            <Card
                              size="small"
                              className={`cursor-pointer transition-all duration-300 ${
                                matchingMethod === "fuzzy"
                                  ? "border-blue-500 bg-blue-50 shadow-lg"
                                  : "border-gray-200 hover:border-blue-300"
                              }`}
                              onClick={() => setMatchingMethod("fuzzy")}
                            >
                              <Radio value="fuzzy" className="mb-2">
                                <div className="flex items-center space-x-2">
                                  <SearchOutlined className="text-blue-600" />
                                  <span className="font-medium">
                                    Fuzzy Match
                                  </span>
                                </div>
                              </Radio>
                              <Text type="secondary" className="text-xs block">
                                Flexible similarity matching
                              </Text>
                            </Card>

                            {/* <Card
                              size="small"
                              className={`cursor-pointer transition-all duration-300 ${
                                matchingMethod === "ai"
                                  ? "border-purple-500 bg-purple-50 shadow-lg"
                                  : "border-gray-200 hover:border-purple-300"
                              }`}
                              onClick={() => setMatchingMethod("ai")}
                            >
                              <Radio value="ai" className="mb-2">
                                <div className="flex items-center space-x-2">
                                  <RobotOutlined className="text-purple-600" />
                                  <span className="font-medium">AI Match</span>
                                </div>
                              </Radio>
                              <Text type="secondary" className="text-xs block">
                                Intelligent context matching
                              </Text>
                            </Card> */}
                          </div>
                        </Radio.Group>
                      </div>

                      {matchingMethod === "fuzzy" && (
                        <div>
                          <Text strong className="block mb-3 text-gray-700">
                            Fuzzy Matching Threshold: {fuzzyPercentage}%
                          </Text>
                          <Slider
                            min={50}
                            max={100}
                            value={fuzzyPercentage}
                            onChange={setFuzzyPercentage}
                            marks={{
                              50: "50%",
                              70: "70%",
                              90: "90%",
                              100: "100%",
                            }}
                            className="mb-2"
                          />
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>More Flexible</span>
                            <span>More Precise</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </Card>
                )}
                <div className="flex flex-col sm:flex-row gap-4 justify-end pt-3 border-t border-gray-200">
                  <Button
                    size="large"
                    onClick={handleSaveChanges}
                    loading={isLoading}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300 font-medium px-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    Save Draft
                  </Button>
                  <Button
                    type="primary"
                    size="large"
                    onClick={handleNextStep}
                    loading={isLoading}
                    disabled={keywords.length === 0}
                    className="bg-gradient-to-r from-blue-700 to-blue-500 border-0 font-medium px-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    Continue
                    <ArrowLeftOutlined className="rotate-180 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="max-w-6xl mx-auto space-y-6">
                {/* Selected Keywords Preview */}
                {/* <Card
                  title={
                    <div className="flex items-center space-x-2">
                      <CheckCircleOutlined className="text-green-600" />
                      <span>Active Keywords</span>
                    </div>
                  }
                  className="border border-green-200 rounded-xl shadow-sm bg-green-50"
                >
                  <div className="flex flex-wrap gap-3">
                    {keywords.map((keyword, index) => (
                      <Tag
                        key={index}
                        color="green"
                        className="px-3 py-1 rounded-full font-medium"
                      >
                        {keyword}
                      </Tag>
                    ))}
                  </div>
                </Card> */}

                {/* Reply Materials */}
                <Card
                  title={
                    <div className="flex items-center space-x-2">
                      <MessageOutlined className="text-orange-600" />
                      <span>Reply Materials</span>
                    </div>
                  }
                  className=" rounded-xl shadow-sm"
                >
                  <div className="space-y-4">
                    {selectedKeywords?.length > 0 && (
                      <div className="flex flex-wrap gap-3 p-4 bg-orange-50 rounded-lg">
                        {selectedKeywords?.map((key, i) => {
                          // Render media preview for images, docs, stickers
                          if (key?.type === 'image' && key?.url) {
                            return (
                              <div key={i} className="flex flex-col items-center gap-2 p-2 bg-white rounded-lg border border-orange-200">
                                <Avatar
                                  shape="square"
                                  size={64}
                                  src={key.url}
                                  icon={<FileImageOutlined />}
                                />
                                <Text className="text-xs text-gray-600 max-w-[100px] truncate">
                                  {key?.name || key?.id}
                                </Text>
                                <Tag size="small" color="orange">Image</Tag>
                              </div>
                            );
                          }

                          if (key?.type === 'doc' && key?.url) {
                            return (
                              <div key={i} className="flex flex-col items-center gap-2 p-2 bg-white rounded-lg border border-orange-200">
                                <Avatar
                                  shape="square"
                                  size={64}
                                  icon={<FileTextOutlined style={{ fontSize: 32, color: '#fa8c16' }} />}
                                  style={{ backgroundColor: '#fff7e6' }}
                                />
                                <Text className="text-xs text-gray-600 max-w-[100px] truncate">
                                  {key?.name || key?.id}
                                </Text>
                                <Tag size="small" color="orange">Document</Tag>
                              </div>
                            );
                          }

                          if (key?.type === 'sticker' && key?.url) {
                            return (
                              <div key={i} className="flex flex-col items-center gap-2 p-2 bg-white rounded-lg border border-orange-200">
                                <Avatar
                                  shape="square"
                                  size={64}
                                  src={key.url}
                                  icon={<FileOutlined />}
                                />
                                <Text className="text-xs text-gray-600 max-w-[100px] truncate">
                                  {key?.name || key?.id}
                                </Text>
                                <Tag size="small" color="orange">Sticker</Tag>
                              </div>
                            );
                          }

                          // Default text display for other types
                          return (
                            <Tag
                              key={i}
                              color="orange"
                              className="px-3 py-0 rounded-full font-medium"
                            >
                              <span className="capitalize">
                                {key?.type}: {key?.name || key?.id}
                              </span>
                            </Tag>
                          );
                        })}
                      </div>
                    )}

                    <ReplyMaterial
                      setSelectedKeywords={handleReplySelection}
                      mapping={true}
                    />
                  </div>
                </Card>

                <div className="flex justify-end pt-1 border-t border-gray-200">
                  <Button
                    type="primary"
                    size="large"
                    onClick={handleFinalSave}
                    loading={isLoading}
                    className="bg-gradient-to-r from-teal-500 to-blue-500 border-0 font-medium px-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    <CheckCircleOutlined className="mr-2" />
                    {editData?.reply?.length > 0
                      ? "Update Configuration"
                      : "Save Configuration"}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>

      <style>{`
        .custom-steps .ant-steps-item-process .ant-steps-item-icon,
        .custom-steps .ant-steps-item-finish .ant-steps-item-icon {
          background: transparent !important;
          border: none !important;
        }

        .custom-steps .ant-steps-item-title {
          color: white !important;
        }

        .custom-steps .ant-steps-item-description {
          color: rgba(255, 255, 255, 0.8) !important;
        }

        .custom-steps .ant-steps-item-tail::after {
          background-color: rgba(255, 255, 255, 0.3) !important;
        }

        .custom-steps .ant-steps-item-finish .ant-steps-item-tail::after {
          background-color: white !important;
        }
      `}</style>
    </div>
  );
};

export default TriggerKeyword;
