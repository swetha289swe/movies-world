import React, { useState } from "react";
import Watchlist from "./watchlist";
import Layout from "./layout/layout";
import { Spin } from 'antd';
// @ts-ignore
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = React.useState<boolean>(false);
  const navigate = useNavigate();


  const handleChange = (e:any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e:any) => {
    e.preventDefault();
    try {
      if (isLogin) {
        setLoading(true);
        await api.post("/auth/login", {
          email: form.email,
          password: form.password,
        }).then((res:any)=>{
          if(res.status == 200){
            const data = res.data.data;
            console.log(data,"DATA");
            sessionStorage.setItem('token',data.token);
            setLoading(false);
            // window.location.reload();
            navigate("/dashboard");
          }
          console.log(res)
        })
        // alert("Login success");
      } else {
        setLoading(true);

        await api.post("/auth/register", form).then((res:any)=>{
          if(res.status == 200){
        setLoading(false);
          }
        })
        alert("Registered");
        setIsLogin(true);
      }
    } catch (err:any) {
      setLoading(false);
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <>
    {sessionStorage.getItem('token') != undefined ? 
      <Layout children={Watchlist} />
:  
<Spin description="Loading..."  spinning={loading} >

    <div className="relative min-h-screen flex items-center justify-center bg-black text-white">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjSBUaSVB-kzKqqQGTrVc0C9lrxFyQVt1hs8Z78zib3OUYc0qpu84AIa4Md8k_2rcym56_o7VstcPNyc_iP5OeNGrFxkBpNonQGla7ULSOFNQQInbYsKMDYK5L8wiuOeFt45jWPteCfYLtJ_KZqWHFsiS6ktPXUJuKWXOwdhXeIjBnChd93M1jr2bivLm9kiC-OVJdrjUxZP0Z355ZeP1NMjHl8BwoTlCRLHVImXQ5O_ynqdbqmBp03Cj8OGIXFeUKM9WJ6kUCjOdU"
          className="w-full h-full object-cover "
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
      </div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-md p-8 bg-black/60 backdrop-blur-xl rounded-xl shadow-2xl">
        <h1 className="text-3xl font-bold mb-2">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          {!isLogin && (
            <input
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              className="w-full p-3 rounded bg-gray-800"
            />
          )}

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full p-3 rounded bg-gray-800"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full p-3 rounded bg-gray-800"
          />

          <button className="w-full bg-red-500 py-3 rounded font-bold">
            {isLogin ? "Sign In" : "Register"}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-400">
          {isLogin ? "New user?" : "Already have an account?"}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="ml-2 text-red-400"
          >
            {isLogin ? "Register" : "Login"}
          </button>
        </p>
      </div>
    </div>
    </Spin>

        }
        </>
  );
}