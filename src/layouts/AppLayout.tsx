import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import "../styles/layout.css";

const AppLayout = () => {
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
