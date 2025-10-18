import { useState } from "react";
import { Tooltip, Avatar, Dropdown } from "antd";
import {
  FaEdit,
  FaInfoCircle,
  FaCopy,
  FaUser,
  FaPlayCircle,
  FaSearchPlus,
  FaRedo,
  FaSearchMinus,
} from "react-icons/fa";
import { toolbarStyle } from "../chatBotStyles";
import { IoMdAdd, IoMdResize, IoMdSettings } from "react-icons/io";
import { StyledMenu, StyledMenuItem } from "../chatBotStyles";
import { FaArrowRight } from "react-icons/fa";

const FlowToolbar = ({ addNode, zoomIn, zoomOut, resetView }) => {
  // const { zoomIn, zoomOut, setViewport } = useReactFlow();
  const [viewSetting, setViewSetting] = useState(false);
  const [sizeView, setSizeView] = useState(false);

  // const resetView = useCallback(() => {
  //   setViewport({ x: 0, y: 0, zoom: 1 }, { duration: 300 });
  // }, [setViewport]);

  const settingList = [
    {
      name: "Update path name",
      icon: <FaEdit style={{ color: "#ffffff" }} size="18px" />,
      click: "",
      backColor: "#087f5b",
    },
    {
      name: "Path Info",
      icon: <FaInfoCircle style={{ color: "#ffffff" }} size="18px" />,
      click: "",
      backColor: "#862e9c",
    },
    {
      name: "Copy Path",
      icon: <FaCopy style={{ color: "#ffffff" }} size="18px" />,
      click: "",
      backColor: "#364fc7",
    },
    {
      name: "Available for Agent",
      icon: <FaUser style={{ color: "#ffffff" }} size="18px" />,
      click: "",
      backColor: "#d9480f",
    },
    {
      name: "Test Path",
      icon: <FaPlayCircle style={{ color: "#ffffff" }} size="18px" />,
      click: "",
      backColor: "#d9480f",
    },
  ];

  const resizeList = [
    {
      name: "Zoom In",
      icon: <FaSearchPlus style={{ color: "#ffffff" }} size="18px" />,
      click: zoomIn,
      backColor: "#0b7285",
    },
    {
      name: "Reset Zoom",
      icon: <FaRedo style={{ color: "#ffffff" }} size="18px" />,
      click: resetView,
      backColor: "#e67700",
    },
    {
      name: "Zoom Out",
      icon: <FaSearchMinus style={{ color: "#ffffff" }} size="18px" />,
      click: zoomOut,
      backColor: "#0b7285",
    },
  ];

  const settingMenu = (form) => (
    <StyledMenu className="fancyText">
      {settingList.map((item) => (
        <StyledMenuItem
          key={item.name}
          onClick={() => {
            item?.click && item.click(form);
          }}
        >
          <Avatar
            size={30}
            style={{
              backgroundColor: item?.backColor,
              cursor: "pointer",
              border: "1px solid lightgray",
            }}
            icon={item.icon}
          />

          <span style={{ marginLeft: 10, fontSize: "12px", fontWeight: "500" }}>
            {item.name}
          </span>
          <span
            style={{
              marginLeft: 10,
              fontSize: "12px",
              fontWeight: "500",
              marginTop: "5px",
            }}
          >
            <FaArrowRight
              style={{
                color: "#339af0",
              }}
            />
          </span>
        </StyledMenuItem>
      ))}
    </StyledMenu>
  );

  const resizeMenu = (form) => (
    <StyledMenu className="fancyText">
      {resizeList.map((item) => (
        <StyledMenuItem
          key={item.name}
          onClick={() => {
            item?.click && item.click(form);
          }}
        >
          <Avatar
            size={30}
            style={{
              backgroundColor: item?.backColor,
              cursor: "pointer",
              border: "1px solid lightgray",
            }}
            icon={item.icon}
          />

          <span style={{ marginLeft: 10, fontSize: "12px", fontWeight: "500" }}>
            {item.name}
          </span>
          <span
            style={{
              marginLeft: 10,
              fontSize: "12px",
              fontWeight: "500",
              marginTop: "5px",
            }}
          >
            <FaArrowRight
              style={{
                color: "#339af0",
              }}
            />
          </span>
        </StyledMenuItem>
      ))}
    </StyledMenu>
  );

  return (
    <div style={toolbarStyle}>
      <Dropdown
        overlay={settingMenu}
        trigger={["click"]}
        placement="bottomRight"
        visible={viewSetting}
        onVisibleChange={(flag) => setViewSetting(flag)}
        style={{ zIndex: 1000 }}
        arrow={{ pointAtCenter: true }}
      >
        <Tooltip
          title="Settings"
          overlayInnerStyle={{
            fontSize: "12px",
            padding: "2px 6px",
            color: "#be4bdb",
            fontWeight: "500",
          }}
          color="#fff"
        >
          <Avatar
            size={35}
            style={{
              backgroundColor: "#be4bdb",
              cursor: "pointer",
            }}
            icon={<IoMdSettings size={22} style={{ color: "#ffffff" }} />}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#9c36b5")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#be4bdb")
            }
          />
        </Tooltip>
      </Dropdown>
      <Tooltip
        title="Add New Node"
        overlayInnerStyle={{
          fontSize: "12px",
          padding: "2px 6px",
          color: "#be4bdb",
          fontWeight: "500",
        }}
        color="#fff"
      >
        <Avatar
          size={35}
          style={{
            backgroundColor: "#be4bdb",
            cursor: "pointer",
          }}
          icon={<IoMdAdd size={22} style={{ color: "#ffffff" }} />}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#9c36b5")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "#be4bdb")
          }
          onClick={addNode}
        />
      </Tooltip>
      <Dropdown
        overlay={resizeMenu}
        trigger={["click"]}
        placement="bottomRight"
        visible={sizeView}
        onVisibleChange={(flag) => setSizeView(flag)}
        style={{ zIndex: 1000 }}
        arrow={{ pointAtCenter: true }}
      >
        <Tooltip
          title="Node Resize"
          overlayInnerStyle={{
            fontSize: "12px",
            padding: "2px 6px",
            color: "#be4bdb",
            fontWeight: "500",
          }}
          color="#fff"
        >
          <Avatar
            size={35}
            style={{
              backgroundColor: "#be4bdb",
              cursor: "pointer",
            }}
            icon={<IoMdResize size={22} style={{ color: "#ffffff" }} />}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#9c36b5")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#be4bdb")
            }
          />
        </Tooltip>
      </Dropdown>
    </div>
  );
};

export default FlowToolbar;
