import React from "react";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";

const Signup = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");


  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      name,
      phone,
      email,
      password,
    };


    try {
      const signup = await axios.post("http://localhost:8080/users/create",data);
      setMessage(signup.data);
      console.log("signup user:", signup.data);

      if(data){
        alert('signup successfully!!')
      }

      setName("");
      setPhone("");
      setEmail("");
      setPassword("");
    } catch (error) {
      console.error("Error fetching users:", error.message);
    }
  };

return (
  <div className="flex justify-center">
  
    <form onSubmit={handleSubmit}>
      <br /><br />

      <center>
      <h1 className="italic text-2xl">Signup User</h1>
      <br />
      </center>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        className="border rounded-sm p-1"
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Enter Number"
        value={phone}
        className="border rounded-sm p-1"
        onChange={(e) => setPhone(e.target.value)}
      />
      <br /><br />


      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        className="border rounded-sm p-1"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />


      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        className="border rounded-sm p-1"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />
      <center>
      <button className="px-5 py-2 bg-green-400 hover:bg-green-800 cursor-pointer rounded-sm">Signup</button>
      <br />
      </center>
    </form>
  </div>
)

};

export default Signup;
