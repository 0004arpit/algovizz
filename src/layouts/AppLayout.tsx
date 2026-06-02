import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import "../styles/layout.css";

const AppLayout = () => (
  <div className="app-layout">
    <Sidebar />
    <div className="content-area">
      <Header />
      <main className="page-content">
        <Outlet />
      </main>
    </div>
  </div>
);

export default AppLayout;
