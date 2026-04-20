// import React from "react";
import Sidebar from "./sidebar";
import Header from "./header";
import "./layout.css";
import Watchlist from "../watchlist";

const Layout = ({ children }:any) => {
  // const Layout = ({  }) => {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main">
        <Header />
        <Watchlist />
        {/* <div className="content">{children}</div> */}
        <Layout children={children} />
      </div>
    </div>
  );
};

export default Layout;