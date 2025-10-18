import React from "react";
import { Modal } from "antd";
import MediaComponent from "../Template/mediaComp";

export default function MediaPreview({ open, setOpen, view }) {
  return (
    <Modal
      open={open}
      onCancel={() => setOpen(false)}
      footer={null}
      width={800}
      title={`Preview - ${view?.type || 'Media'}`}
      centered
    >
      <MediaComponent type={view?.type} source={view?.source} />
    </Modal>
  );
}
