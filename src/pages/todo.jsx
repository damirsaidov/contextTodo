import { useTodos } from "../context/todoContext";
import { useState } from "react";
import { Button, Checkbox, Input, Modal, Space, Tag } from "antd";
import { Link } from "react-router-dom";
export default function Todo() {
  const [name, setText] = useState("");
  const [edit, setEdit] = useState("");
  const [modal, setModal] = useState(false);
  const [id, setId] = useState(null);
  const { todos, addTodo, toggleTodo, removeTodo, editTodo } = useTodos();
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addTodo(name);
    console.log(name, Date.now());
    setText("");
  };
  return (
    <div style={{ paddingTop: "20px" }}>
      <form
        className='comp'
        onSubmit={handleSubmit}
        style={{ padding: "16px" }}
      >
        <Space>
          <Input
            value={name}
            onChange={(e) => setText(e.target.value)}
            placeholder='Add Todo'
          />
          <Button type='primary' htmlType='submit'>
            Add
          </Button>
        </Space>
      </form>
      <div>
        {todos.map((e) => (
          <div className='cart' key={e.id}>
            <h1>{e.name}</h1>
            <Space>
              <Tag color={e.status ? "green" : "red"}>
                {e.status ? "active" : "inactive"}
              </Tag>
              <Button danger onClick={() => removeTodo(e.id)}>
                Delete
              </Button>
              <Button
                onClick={() => {
                  setEdit(e.name);
                  setId(e.id);
                  setModal(true);
                }}
              >
                Edit
              </Button>
              <Link to={`todo/about/${e.id}`}>Info</Link>
              <Checkbox checked={e.status} onChange={() => toggleTodo(e.id)} />
            </Space>
          </div>
        ))}
      </div>
      <Modal
        title='Edit Todo'
        open={modal}
        onCancel={() => setModal(false)}
        onOk={() => {
          editTodo(id, edit);
          setModal(false);
        }}
      >
        <Input value={edit} onChange={(e) => setEdit(e.target.value)} />
      </Modal>
    </div>
  );
}
