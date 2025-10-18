import React, { useState, useEffect } from "react";
import { startGetFlowDetails } from "../../../actions/whatsApp/Flows";
import { useDispatch } from "react-redux";
import Preview from "../flows/Preview";
export default function FlowPreview({ id }) {
  const dispatch = useDispatch();
  const [data, setData] = useState(null);
  console.log(data, "dataajjjjjjjjjjjjj");
  useEffect(() => {
    if (id) {
      dispatch(
        startGetFlowDetails({
          flowId: id,
          fields:
            "id,name,categories,preview,status,validation_errors,json_version,data_api_version,data_channel_uri",
        })
      )
        .then((res) => {
          if (res.meta.requestStatus === "fulfilled") {
            setData(res?.payload?.jsonData);
          }
        })
        .catch((error) => {
          console.error("Error fetching flows:", error);
        });
    }
  }, [id]);
  return (
    <div>
      <Preview previewData={data} />
    </div>
  );
}
