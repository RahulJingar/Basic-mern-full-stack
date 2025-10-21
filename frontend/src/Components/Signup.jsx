import React from "react";
import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { name, phone, email, password };

    if(name && phone && email && password){
      navigate('/login');
      alert('signup successfully!!')
    }else{
      alert('please fill the all input')
    }

    try {
      const signup = await axios.post("http://localhost:8080/users/create", data);
      setMessage(signup.data);
      console.log("signup user:", signup.data);

      setName("");
      setPhone("");
      setEmail("");
      setPassword("");
    } catch (error) {
      console.error("Error fetching users:", error.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-2xl rounded-3xl px-10 py-8 w-full max-w-md flex flex-col gap-5"
      >
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-4 italic">
          Signup User
        </h1>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
        />

        <input
          type="text"
          placeholder="Enter Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
        />

        <button className="bg-green-500 hover:bg-green-700 text-white font-semibold py-3 rounded-xl shadow-lg transition duration-300">
          Signup
        </button>

        <Link
          to="/login"
          className="text-center text-blue-500 hover:text-blue-700 underline mt-2"
        >
          Go to Login
        </Link>
      </form>
    </div>
  );
};

export default Signup;
