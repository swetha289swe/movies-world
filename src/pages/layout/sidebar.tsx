// import axios from "axios";
// import React from "react";
// @ts-ignore
import { useNavigate } from "react-router-dom";
// @ts-ignore
import api from "../../services/api";

export default function Sidebar() {
  const navigate = useNavigate();
    const logout = async () =>{
        await api.post("/auth/logout").then((res:any)=>{
            if(res.status == 200){
              const data = res.data.data;
              console.log(data,"DATA");
              sessionStorage.removeItem('token')
              // window.location.reload();
              navigate("/");
            }
        });
    };
  return (
    <div className="sidebar">
      <h2 className="logo">MOVIES WORLD</h2>

      <div className="menu">
        <p>Home</p>
        <p>Trending</p>
        <p className="active">Watchlist</p>
        <p>Downloads</p>
        <p>History</p>
      </div>
        <button className="upgrade" onClick={logout} >Logout</button>
      {/* <button className="upgrade">Upgrade to 4K</button> */}
    </div>
  );
};

 