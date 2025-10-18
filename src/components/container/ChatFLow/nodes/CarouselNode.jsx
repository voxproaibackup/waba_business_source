import React from "react";
import { Handle, Position } from "reactflow";
import { Card, Typography, Button, Carousel } from "antd";
import { CgCarousel } from "react-icons/cg";
import NodeMenu from "./NodeMenu";
const { Text, Paragraph } = Typography;

const SendCarouselNode = ({ data, id }) => {
  return (
    <Card
      className="w-[370px] shadow-md rounded-lg border border-orange-200"
      title={
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <CgCarousel className="mr-2 text-orange-900" size={16} />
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
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-teal-500 rounded-full"
      />

      <div className="flex flex-col gap-2 my-2">
        <Paragraph ellipsis={{ rows: 2 }} className="text-gray-700">
          {data.content}
        </Paragraph>

        {data?.carouselItems?.length > 0 ? (
          <Carousel
            infinite={false}
            arrows
            className="rounded overflow-hidden p-3 bg-gray-900"
          >
            {data.carouselItems.map((item, index) => (
              <div key={index} className="p-2">
                <Card
                  className="border border-gray-100 shadow-sm"
                  size="small"
                  cover={
                    <img
                      alt={item.title}
                      src={item.imageUrl}
                      className="h-32 w-full object-cover rounded-t-md"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/300x128?text=Image+Not+Found";
                      }}
                    />
                  }
                >
                  <div className="flex flex-col gap-2">
                    <Text strong className="text-gray-800 text-sm">
                      {item.title}
                    </Text>
                    <Button
                      type="primary"
                      size="small"
                      className="!bg-teal-600 hover:!bg-teal-700 !text-white rounded-md"
                    >
                      {item.buttonText}
                    </Button>
                  </div>
                </Card>
              </div>
            ))}
          </Carousel>
        ) : (
          <div className="bg-gray-100 rounded p-2 text-sm text-center text-gray-600">
            No carousel items found
          </div>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-teal-500 rounded-full"
      />
    </Card>
  );
};

export default SendCarouselNode;
