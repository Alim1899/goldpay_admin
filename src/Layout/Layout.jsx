import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import classes from "./Layout.module.css";

const Layout = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={classes.layout}>
      <Sidebar collapsed={collapsed} />
      <div className={classes.main}>
        <Topbar onToggle={() => setCollapsed((p) => !p)} />
        <main className={classes.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;