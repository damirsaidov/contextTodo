import { useState } from "react";
import "../index.css";
import { Link, Outlet } from "react-router-dom";
import { Space, Switch } from "antd";
export default function Layout() {
  const [darkMode, setDarkMode] = useState(false);
  return (
    <div className={darkMode ? "dark" : "white"}>
      <div style={{ maxWidth: "1300px", margin: "auto" }}>
        <div className='comp' style={{ padding: "16px" }}>
          <Space>
            <Link to={"/"}>Todo sync</Link> 
            <Link to={"/counter"}>Counter</Link>
            <Switch checked={darkMode} onChange={setDarkMode} />
          </Space>
        </div>
        <Outlet />
      </div>
    </div>
  );
}
  