import React, { useRef, useState } from "react";
import { Button, Space, Typography, Menu, Dropdown } from "antd";
import {
  BoldOutlined,
  ItalicOutlined,
  SmileOutlined,
  CodeOutlined,
} from "@ant-design/icons";
import data from "@emoji-mart/data";
import Picker from "@emoji-mart/react";

const { Text } = Typography;

const variables = [
  { label: "Phone", value: "{{phone}}" },
  { label: "Name", value: "{{name}}" },
  { label: "Email", value: "{{email}}" },
];

const MessageNodeForm = () => {
  const editorRef = useRef(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const exec = (command) => {
    document.execCommand(command, false, null);
    editorRef.current.focus();
  };

  const insertAtCursor = (text) => {
    const selection = window.getSelection();
    if (!selection || !selection.rangeCount) return;

    const range = selection.getRangeAt(0);
    range.deleteContents();
    const node = document.createTextNode(text);
    range.insertNode(node);
    range.setStartAfter(node);
    range.setEndAfter(node);
    selection.removeAllRanges();
    selection.addRange(range);

    editorRef.current.focus();
  };

  const onEmojiSelect = (emoji) => {
    insertAtCursor(emoji.native);
    setShowEmojiPicker(false);
  };

  const menu = (
    <Menu>
      {variables.map((v) => (
        <Menu.Item key={v.value} onClick={() => insertAtCursor(v.value)}>
          {v.label}
        </Menu.Item>
      ))}
    </Menu>
  );

  const handleSaveClick = () => {
    console.log(editorRef.current.innerHTML, "this is for test");
  };

  return (
    <div>
      <Text strong style={{ marginBottom: 8, display: "block" }}>
        Message
      </Text>

      <div
        ref={editorRef}
        contentEditable
        style={{
          border: "1px solid #ccc",
          borderRadius: 8,
          padding: 12,
          minHeight: 120,
          marginBottom: 12,
          whiteSpace: "pre-wrap",
        }}
      />

      <Space wrap>
        <Button icon={<BoldOutlined />} onClick={() => exec("bold")} />
        <Button icon={<ItalicOutlined />} onClick={() => exec("italic")} />
        <Button
          icon={<SmileOutlined />}
          onClick={() => setShowEmojiPicker(!showEmojiPicker)}
        />
        {variables.map((v) => (
          <Button
            key={v.value}
            icon={<CodeOutlined />}
            onClick={() => insertAtCursor(v.value)}
          >
            {v.label}
          </Button>
        ))}
        {/* <Dropdown overlay={menu}>
          <Button icon={<CodeOutlined />}>Insert Variable</Button>
        </Dropdown> */}
      </Space>

      {showEmojiPicker && (
        <div style={{ position: "absolute", zIndex: 10 }}>
          <Picker data={data} onEmojiSelect={onEmojiSelect} />
        </div>
      )}

      <Button
        type="primary"
        style={{ marginTop: 16 }}
        onClick={handleSaveClick}
      >
        Save Message
      </Button>
    </div>
  );
};

export default MessageNodeForm;

// import React, { useState } from "react";
// import { Button, Space, Typography, Input, Dropdown, Menu } from "antd";
// import {
//   BoldOutlined,
//   ItalicOutlined,
//   SmileOutlined,
//   CodeOutlined,
// } from "@ant-design/icons";
// import data from "@emoji-mart/data";
// import Picker from "@emoji-mart/react";

// const variables = [
//   { label: "Phone", value: "{{phone}}" },
//   { label: "Name", value: "{{name}}" },
//   { label: "Email", value: "{{email}}" },
// ];

// const { Text } = Typography;

// const MessageNodeForm = () => {
//   const [message, setMessage] = useState("");
//   const [showEmojiPicker, setShowEmojiPicker] = useState(false);

//   const onEmojiSelect = (emoji) => {
//     setMessage((prevMessage) => prevMessage + emoji.native);
//     setShowEmojiPicker(false);
//   };

//   const insertVariable = (variable) => {
//     setMessage((prevMessage) => prevMessage + variable);
//   };

//   const exec = (command) => {
//     document.execCommand(command, false, null);
//   };

//   const handleMessageChange = (e) => {
//     setMessage(e.target.value);
//   };

//   const menu = (
//     <Menu>
//       {variables.map((v) => (
//         <Menu.Item key={v.value} onClick={() => insertVariable(v.value)}>
//           {v.label}
//         </Menu.Item>
//       ))}
//     </Menu>
//   );

//   return (
//     <div>
//       <Text strong style={{ marginBottom: 8, display: "block" }}>
//         Message
//       </Text>
//       <Input.TextArea
//         value={message}
//         onChange={handleMessageChange}
//         rows={4}
//         style={{
//           border: "1px solid #ccc",
//           borderRadius: 8,
//           padding: 12,
//           marginBottom: 12,
//           whiteSpace: "pre-wrap",
//         }}
//       />

//       <Space wrap>
//         <Button icon={<BoldOutlined />} onClick={() => exec("bold")} />
//         <Button icon={<ItalicOutlined />} onClick={() => exec("italic")} />
//         <Button
//           icon={<SmileOutlined />}
//           onClick={() => setShowEmojiPicker(!showEmojiPicker)}
//         />
//         <Dropdown overlay={menu}>
//           <Button icon={<CodeOutlined />}>Insert Variable</Button>
//         </Dropdown>
//       </Space>

//       {showEmojiPicker && (
//         <div style={{ position: "absolute", zIndex: 10 }}>
//           <Picker data={data} onEmojiSelect={onEmojiSelect} />
//         </div>
//       )}

//       <Button type="primary" style={{ marginTop: 16 }}>
//         Save Message
//       </Button>
//     </div>
//   );
// };

// export default MessageNodeForm;

// import React, { useState } from "react";
// import { Button, Space, Typography, Input, Dropdown, Menu } from "antd";
// import {
//   BoldOutlined,
//   ItalicOutlined,
//   SmileOutlined,
//   CodeOutlined,
// } from "@ant-design/icons";
// import data from "@emoji-mart/data";
// import Picker from "@emoji-mart/react";

// const variables = [
//   { label: "Phone", value: "{{phone}}" },
//   { label: "Name", value: "{{name}}" },
//   { label: "Email", value: "{{email}}" },
// ];

// const { Text } = Typography;

// const MessageNodeForm = () => {
//   const [message, setMessage] = useState("");
//   const [showEmojiPicker, setShowEmojiPicker] = useState(false);
//   const [bold, setBold] = useState(false);
//   const [italic, setItalic] = useState(false);

//   const onEmojiSelect = (emoji) => {
//     setMessage((prevMessage) => prevMessage + emoji.native);
//     setShowEmojiPicker(false);
//   };

//   const insertVariable = (variable) => {
//     setMessage((prevMessage) => prevMessage + variable);
//   };

//   const toggleBold = () => {
//     setBold((prev) => !prev);
//   };

//   const toggleItalic = () => {
//     setItalic((prev) => !prev);
//   };

//   const handleMessageChange = (e) => {
//     setMessage(e.target.value);
//   };

//   const menu = (
//     <Menu>
//       {variables.map((v) => (
//         <Menu.Item key={v.value} onClick={() => insertVariable(v.value)}>
//           {v.label}
//         </Menu.Item>
//       ))}
//     </Menu>
//   );

//   const getFormattedMessage = () => {
//     let formattedMessage = message;
//     if (bold) {
//       formattedMessage = `<b>${formattedMessage}</b>`;
//     }
//     if (italic) {
//       formattedMessage = `<i>${formattedMessage}</i>`;
//     }
//     return formattedMessage;
//   };

//   return (
//     <div>
//       <Text strong style={{ marginBottom: 8, display: "block" }}>
//         Message
//       </Text>
//       <Input.TextArea
//         value={getFormattedMessage()}
//         onChange={handleMessageChange}
//         rows={4}
//         style={{
//           border: "1px solid #ccc",
//           borderRadius: 8,
//           padding: 12,
//           marginBottom: 12,
//           whiteSpace: "pre-wrap",
//         }}
//       />

//       <Space wrap>
//         <Button
//           icon={<BoldOutlined />}
//           onClick={toggleBold}
//           style={{ fontWeight: bold ? "bold" : "normal" }}
//         />
//         <Button
//           icon={<ItalicOutlined />}
//           onClick={toggleItalic}
//           style={{ fontStyle: italic ? "italic" : "normal" }}
//         />
//         <Button
//           icon={<SmileOutlined />}
//           onClick={() => setShowEmojiPicker(!showEmojiPicker)}
//         />
//         <Dropdown overlay={menu}>
//           <Button icon={<CodeOutlined />}>Insert Variable</Button>
//         </Dropdown>
//       </Space>

//       {showEmojiPicker && (
//         <div style={{ position: "absolute", zIndex: 10 }}>
//           <Picker data={data} onEmojiSelect={onEmojiSelect} />
//         </div>
//       )}

//       <Button type="primary" style={{ marginTop: 16 }}>
//         Save Message
//       </Button>
//     </div>
//   );
// };

// export default MessageNodeForm;

// import React, { useState, useRef } from "react";
// import { Button, Space, Typography, Input, Dropdown, Menu } from "antd";
// import {
//   BoldOutlined,
//   ItalicOutlined,
//   SmileOutlined,
//   CodeOutlined,
// } from "@ant-design/icons";
// import data from "@emoji-mart/data";
// import Picker from "@emoji-mart/react";
// import { StyledTextArea } from "../chatBotStyles";

// const variables = [
//   { label: "Phone", value: "{{phone}}" },
//   { label: "Name", value: "{{name}}" },
//   { label: "Email", value: "{{email}}" },
// ];

// const { Text } = Typography;

// const MessageNodeForm = () => {
//   const [message, setMessage] = useState("");
//   const [showEmojiPicker, setShowEmojiPicker] = useState(false);
//   const textAreaRef = useRef(null);

//   const onEmojiSelect = (emoji) => {
//     setMessage((prevMessage) => prevMessage + emoji.native);
//     setShowEmojiPicker(false);
//   };

//   const insertVariable = (variable) => {
//     const cursorPosition = textAreaRef.current.selectionStart;
//     const currentValue = message;
//     const newMessage = currentValue.substring(0, cursorPosition) + variable;
//     setMessage(newMessage);
//     setTimeout(() => {
//       textAreaRef.current.selectionStart = textAreaRef.current.selectionEnd =
//         cursorPosition + variable.length;
//     }, 0);
//   };

//   const handleBold = () => {
//     const selection = window.getSelection();
//     const range = selection.getRangeAt(0);
//     const selectedText = range.toString();

//     if (selectedText) {
//       const boldText = `<b>${selectedText}</b>`;
//       const currentValue = message;
//       const cursorPosition = textAreaRef.current.selectionStart;

//       // Replace selected text with bold HTML
//       const newMessage =
//         currentValue.substring(0, cursorPosition) +
//         boldText +
//         currentValue.substring(cursorPosition + selectedText.length);

//       setMessage(newMessage);
//       textAreaRef.current.focus();
//     }
//   };

//   // Apply italic formatting to selected text
//   const handleItalic = () => {
//     const selection = window.getSelection();
//     const range = selection.getRangeAt(0);
//     const selectedText = range.toString();

//     if (selectedText) {
//       const italicText = `<i>${selectedText}</i>`;
//       const currentValue = message;
//       const cursorPosition = textAreaRef.current.selectionStart;

//       // Replace selected text with italic HTML
//       const newMessage =
//         currentValue.substring(0, cursorPosition) +
//         italicText +
//         currentValue.substring(cursorPosition + selectedText.length);

//       setMessage(newMessage);
//       textAreaRef.current.focus();
//     }
//   };

//   // Update message when the input changes
//   const handleMessageChange = (e) => {
//     setMessage(e.target.value);
//   };

//   // Define dropdown menu for variable insertion
//   const menu = (
//     <Menu>
//       {variables.map((v) => (
//         <Menu.Item key={v.value} onClick={() => insertVariable(v.value)}>
//           {v.label}
//         </Menu.Item>
//       ))}
//     </Menu>
//   );

//   return (
//     <div>
//       <Text strong style={{ marginBottom: 8, display: "block" }}>
//         Message
//       </Text>
//       <StyledTextArea
//         ref={textAreaRef}
//         value={message}
//         onChange={handleMessageChange}
//         rows={4}
//         style={{
//           border: "1px solid #ccc",
//           borderRadius: 8,
//           padding: 12,
//           whiteSpace: "pre-wrap",
//         }}
//       />

//       <Space wrap>
//         <Button icon={<BoldOutlined />} onClick={handleBold} />
//         <Button icon={<ItalicOutlined />} onClick={handleItalic} />
//         <Button
//           icon={<SmileOutlined />}
//           onClick={() => setShowEmojiPicker(!showEmojiPicker)}
//         />
//         <Dropdown overlay={menu}>
//           <Button icon={<CodeOutlined />}>Insert Variable</Button>
//         </Dropdown>
//       </Space>
//       {showEmojiPicker && (
//         <div style={{ position: "absolute", zIndex: 10 }}>
//           <Picker data={data} onEmojiSelect={onEmojiSelect} />
//         </div>
//       )}

//       <Button type="primary" style={{ marginTop: 16 }}>
//         Save Message
//       </Button>
//     </div>
//   );
// };

// export default MessageNodeForm;
