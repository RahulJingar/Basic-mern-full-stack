import React from "react";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const loginHandle = async (e) => {
    e.preventDefault();
    if (!(email && password)) {
      alert("Please enter email and password");
      return;
    }

    try {
      const data = { email, password };
      const response = await axios.post("http://127.0.0.1:8080/users/login", data);
      console.log(response, ">>>>>>response>>>>>");
      navigate('/allData')


      if (data) {
        alert("Login successfully");
      } else {
        alert("Wrong detail");
      }

      setMessage(response.data);
      setEmail("");
      setPassword("");
      console.log("Login:", response);
    } catch (error) {
      console.error("error:", error);
    }
  };



  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Login</h1>
        <form onSubmit={loginHandle} className="space-y-4">
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button 
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-300 font-semibold">
            Login
          </button>
        </form>

      </div>
    </div>
  );
};

export default Login;
