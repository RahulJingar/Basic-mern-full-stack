import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

const Insert = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [caste, setCaste] = useState("");
  const [religion, setReligion] = useState("");
  const [address, setAddress] = useState("");
  const [state, setState] = useState("");
  const navigate = useNavigate();

  const createHandle = async (e) => {
    e.preventDefault();
    const data = {
      name,
      phone,
      email,
      password,
    };

    console.log(`>>>>data>>>>`, data);

    if (!(name && phone && email && password)) {
      alert("all input field are required!!");
    }

    try {
      const response = await axios.post(`http://localhost:8080/users/insert`, data);
      setName("");
      setPhone("");
      setEmail("");
      setPassword("");
      console.log(`>>>response>>>>>`, response);
    } catch (error) {
      console.log(`error:`, error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 to-green-200">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-[400px]">
        <h1 className="text-3xl font-semibold text-center text-green-700 mb-6">
          Insert Data
        </h1>

        <form onSubmit={createHandle} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Email"
            value={email}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Phone"
            value={phone}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Password"
            value={password}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="mt-2 w-full py-2 bg-green-500 text-white font-medium rounded-md hover:bg-green-700 transition duration-300"
          >
            Create
          </button>
        </form>

        <button
          onClick={() => navigate(-1)}
          className="mt-4 w-full py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 transition duration-300"
        >
          Back
        </button>
      </div>
    </div>
  );
};

export default Insert;
