import {useLayoutEffect} from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import "../styles/layout.css";

const AppLayout = () => {
  const {pathname, hash} = useLocation();
  useLayoutEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="app-layout">
      <div className="content-area">
        <Header />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
