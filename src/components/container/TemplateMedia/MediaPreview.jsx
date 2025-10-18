import React from "react";
import MediaComponent from "../Template/mediaComp";
export default function MediaPreview({ view }) {
  return (
    <div>
      <MediaComponent type={view?.type} source={view?.source} />
    </div>
  );
}
