import React from "react";
import axios from "axios";
import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const loginHandle = async (e) => {
    e.preventDefault();
     if (!(email && password)) {
        alert('Please enter email and password')
        return;
      }

    try {
      const data = { email, password };
      const response = await axios.post("http://127.0.0.1:8080/users/login",data);
      console.log(response, ">>>>>>response>>>>>");
        if(data){
          alert('login successfully')
        }else{
          alert('wrong detail')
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
    <div className="flex justify-center">
      <form onSubmit={loginHandle}>
        <br />
        <br />
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          className="border rounded-sm p-1"
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          className="border rounded-sm p-1"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <br />

        <center>
          <button className="px-5 py-2 bg-green-400 hover:bg-green-800 cursor-pointer rounded-sm">
            Login
          </button>
        </center>
      </form>

      

    </div>
  );
};

export default Login;
