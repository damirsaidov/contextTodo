import { useState } from "react";
import { useTodos } from "../context/todoContext";
import { Button, Input, Modal, Space, Tag } from "antd";
export default function Counter() {
  const { count, plusCount, minusCount, resetCount, changeCount } = useTodos();
  const [value, setValue] = useState("");
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        textAlign: "center",
        justifySelf: "center",
      }}
    >
      <h1>{count}</h1>
      <Space>
        <Button type='dashed' onClick={() => minusCount()}>
          -
        </Button>
        <Button type='primary' onClick={() => plusCount()}>
          +
        </Button>
        <Button danger onClick={resetCount}>
          Reset count
        </Button>
        <Input
          type={"number"}
          placeholder='Change state'
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <Button
          type='default'
          onClick={() => [value.trim() ? changeCount(value) : "", setValue("")]}
        >
          OK
        </Button>
      </Space>
    </div>
  );
}