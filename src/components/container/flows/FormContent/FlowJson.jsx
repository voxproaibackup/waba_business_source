import React, { useState } from "react";
import { Form, Radio, Input, Button } from "antd";

const DynamicForm = ({ flowJson }) => {
  const [form] = Form.useForm();
  const screen = flowJson.screens[0];
  const data = screen.data;

  const [visibilities, setVisibilities] = useState({
    show_main_options: false,
    show_raise_claim_fields: false,
    show_check_status_fields: false,
    show_general_queries: false,
  });

  const onValuesChange = (changedValues, allValues) => {
    setVisibilities({
      show_main_options: !!allValues.select_season,
      show_raise_claim_fields: allValues.select_main_option === "raise_claim",
      show_check_status_fields: allValues.select_main_option === "check_status",
      show_general_queries: allValues.select_main_option === "general_queries",
    });
  };

  const evaluateVisible = (visibleExpr) => {
    if (!visibleExpr) return true;
    const match = visibleExpr.match(/\${data\.(\w+)}/);
    if (match) {
      const flag = match[1];
      return visibilities[flag];
    }
    return true;
  };

  const getDataSource = (dataSourceExpr) => {
    const match = dataSourceExpr.match(/\${data\.(\w+)}/);
    if (match) {
      const key = match[1];
      return data[key].__example__;
    }
    return [];
  };

  return (
    <Form form={form} onValuesChange={onValuesChange} layout="vertical">
      {screen.layout.children.map((child, index) => {
        const visible = evaluateVisible(child.visible);

        if (!visible) return null;

        if (child.type === "RadioButtonsGroup") {
          const options = getDataSource(child["data-source"]).map((option) => (
            <Radio key={option.id} value={option.id}>
              {option.title}
            </Radio>
          ));
          return (
            <Form.Item key={index} name={child.name} label={child.label}>
              <Radio.Group>{options}</Radio.Group>
            </Form.Item>
          );
        } else if (child.type === "TextInput") {
          return (
            <Form.Item key={index} name={child.name} label={child.label}>
              <Input />
            </Form.Item>
          );
        } else if (child.type === "Button") {
          return (
            <Form.Item key={index}>
              <Button type="primary">{child.label}</Button>
            </Form.Item>
          );
        } else if (child.type === "Footer") {
          return "";
          // <Form.Item key={index}>
          //   <Button type="primary" htmlType="submit">
          //     {child.label}
          //   </Button>
          // </Form.Item>
        }
        return null;
      })}
    </Form>
  );
};

export default DynamicForm;
