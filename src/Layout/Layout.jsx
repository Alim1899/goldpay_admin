import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import classes from "./Layout.module.css";

const MOBILE_QUERY = "(max-width: 768px)";

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isMobile;
};

const Layout = () => {
  const isMobile = useIsMobile();
  const [collapsed, setCollapsed] = useState(false); // დესკტოპი
  const [drawerOpen, setDrawerOpen] = useState(false); // მობილური

  const handleToggle = () =>
    isMobile ? setDrawerOpen((p) => !p) : setCollapsed((p) => !p);

  return (
    <div className={classes.layout}>
      <Sidebar
        collapsed={!isMobile && collapsed}
        open={isMobile && drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
      <div className={classes.main}>
        <Topbar onToggle={handleToggle} />
        <main className={classes.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;