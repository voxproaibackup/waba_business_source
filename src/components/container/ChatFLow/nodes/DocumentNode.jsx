import React, { useState } from "react";
import { Handle, Position } from "reactflow";
import { Card, Typography, Button } from "antd";
import { FileText, ExternalLink } from "lucide-react";
import ConditionsAndHandles from "./OptionsWithHandle/OptionsHanlder";
const { Text, Paragraph } = Typography;
import NodeMenu from "./NodeMenu";
const DocumentNode = ({ data, id }) => {
  const [showPreview, setShowPreview] = useState(false);
  const documentUrl = data.documentUrl || "";

  const togglePreview = () => {
    setShowPreview(!showPreview);
  };

  const handleOpenDocument = () => {
    if (documentUrl) {
      window.open(documentUrl, "_blank");
    }
  };

  return (
    <Card
      className="w-[250px] shadow-md border border-amber-300 rounded-md"
      title={
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <FileText className="mr-2 text-amber-600" size={16} />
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
        className="w-2 h-2 bg-amber-600"
      />

      <div className="flex flex-col gap-2 my-2">
        <Paragraph ellipsis={{ rows: 2 }} className="mb-2">
          {data.content || "Document description"}
        </Paragraph>

        <div className="bg-amber-50 border border-amber-200 rounded p-2 text-xs">
          <div className="flex justify-between items-center mb-2">
            <span>Document: {data.filename || "document.pdf"}</span>
            {documentUrl && (
              <button
                onClick={handleOpenDocument}
                className="text-amber-600 hover:text-amber-700"
              >
                <ExternalLink size={14} />
              </button>
            )}
          </div>

          {documentUrl && (
            <>
              <Button
                type="text"
                size="small"
                onClick={togglePreview}
                className="w-full text-amber-600 hover:text-amber-700 mt-1"
              >
                {showPreview ? "Hide Preview" : "Show Preview"}
              </Button>

              {showPreview && (
                <div
                  className="mt-2 border border-amber-300 rounded overflow-hidden"
                  style={{ height: "150px" }}
                >
                  {documentUrl.endsWith(".pdf") ? (
                    <iframe
                      src={`${documentUrl}#view=FitH`}
                      className="w-full h-full"
                      title="PDF Preview"
                    />
                  ) : documentUrl.endsWith(".txt") ||
                    documentUrl.endsWith(".md") ||
                    documentUrl.endsWith(".html") ? (
                    <iframe
                      src={documentUrl}
                      className="w-full h-full"
                      title="Document Preview"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-amber-100 text-center p-2">
                      <span>Preview not available for this file type</span>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <ConditionsAndHandles
        optionsType={data.optionsType}
        options={data.options}
      />
    </Card>
  );
};

export default DocumentNode;
