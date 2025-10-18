import React from "react";
import { Handle, Position } from "reactflow";
import { Card, Typography } from "antd";
import { Image as ImageIcon } from "lucide-react";
import { Image } from "antd";
import ConditionsAndHandles from "./OptionsWithHandle/OptionsHanlder";
import NodeMenu from "./NodeMenu";
const { Text, Paragraph } = Typography;

const ImageNode = ({ data, id }) => {
  const imageUrl =
    data.imageUrl ||
    "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=250";
  const altText = data.altText || "Image";

  return (
    <Card
      className="w-[300px] shadow-md border border-indigo-300 rounded-md p-1"
      title={
        <div className="flex justify-between ">
          <div className="flex items-center">
            <ImageIcon className="mr-2 text-indigo-500" />
            <Text strong>{data.label}</Text>
          </div>
          <NodeMenu
            onEdit={() => {
              data.onEdit(id);
            }}
            onDelete={() => console.log("Delete clicked")}
            onCopy={() => console.log("Copy clicked")}
          />
        </div>
      }
      size="small"
      cover={
        <div className="overflow-hidden " style={{ maxHeight: "170px" }}>
          <img
            src={imageUrl}
            alt={altText}
            className="w-full h-full object-contain"
          />
        </div>
      }
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-2 h-2 bg-indigo-500"
      />

      <Paragraph ellipsis={{ rows: 2 }} className="mt-2">
        {data.content}
      </Paragraph>
      <ConditionsAndHandles
        optionsType={data.optionsType}
        options={data.options}
      />
    </Card>
  );
};

export default ImageNode;
