import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./pages/layout";
import Todo from "./pages/todo";
import Counter from "./pages/counter";
import TodoId from "./pages/todoId";
const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Todo />,
        },
        {
          path: "counter",
          element: <Counter />,
        },
        {
          path: "todo/about/:id",
          element: <TodoId />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};
export default App;
