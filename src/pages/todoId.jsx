import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTodos } from "../context/todoContext";
import { Button, Space, Tag } from "antd";
const TodoId = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { todos } = useTodos();
  const info = todos.find((e) => e.id == id);
  return (
    <div>
      <h1>{info?.name}</h1>
      <Space>
        <Tag color={info?.status ? "green" : "red"}>
          {info?.status ? "active" : "inactive"}
        </Tag>
        <Button type='primary' onClick={() => navigate(-1)}>
          Go back
        </Button>
      </Space>
    </div>
  );
};
export default TodoId;
