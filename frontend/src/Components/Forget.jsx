import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router";

const Forget = () => {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  const userData = {
    email,
    newPassword,
  };

  const forgetHandle = async (e) => {
    e.preventDefault();
    const forgetData = await axios.patch(`http://localhost:8080/users/forget`, userData);
    console.log(`>>>>>forget>>>>>`, forgetData);

    if (!(email && newPassword)) {
      alert("please fill all input field");
      return;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200 px-6">
      <form
        onSubmit={forgetHandle}
        className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8 flex flex-col gap-5 border border-gray-100"
      >
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-4">
          🔐 Reset Password
        </h2>

        <input
          type="text"
          placeholder="Enter Email"
          value={email}
          className="border border-gray-300 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-gray-400 transition"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter New Password"
          value={newPassword}
          className="border border-gray-300 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-gray-400 transition"
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <button
          className="w-full bg-gray-700 hover:bg-gray-900 text-white font-semibold py-3 rounded-xl shadow-md transition-all duration-300 active:scale-95"
        >
          Reset Password
        </button>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-xl shadow transition-all duration-300"
        >
          Back
        </button>
      </form>
    </div>
  );
};

export default Forget;
