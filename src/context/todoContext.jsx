import { createContext, useContext, useState } from "react";
const TodoContext = createContext();
export function TodoProvider({ children }) {
  const [todos, setTodos] = useState([]);
  const [count, setCount] = useState(0);
  const plusCount = () => {
    setCount((prev) => prev-1+2);
  }; 
  const minusCount = () => {
    setCount((prev) => prev-1);
  };
  const changeCount = (inp) => {
    setCount((prev) => inp);
  };
  const resetCount = () => {
    setCount((prev) => 0);
  };
  const addTodo = (name) => {
    setTodos((prev) => [...prev, { id: Date.now(), name, status: false }]);
  };
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((e) => (e.id == id ? { ...e, status: !e.status } : e))
    );
  };
  const editTodo = (id, name) => {
    setTodos((prev) => prev.map((e) => (e.id == id ? { ...e, name } : e)));
  };
  const removeTodo = (id) => {
    setTodos((prev) => prev.filter((e) => e.id != id));
  };
  return (
    <TodoContext.Provider
      value={{
        todos,
        addTodo,
        toggleTodo,
        removeTodo,
        editTodo,
        count,
        plusCount,
        minusCount,
        resetCount,
        changeCount,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}
export function useTodos() {
  return useContext(TodoContext);
}
