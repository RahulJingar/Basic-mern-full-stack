import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router";

const Reset = () => {
  const [email, setEmail] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate(-1);

  const resetData = {
    email,
    oldPassword,
    newPassword,
  };

  const resetHandle = async (e) => {
    e.preventDefault();
    if (!(email && oldPassword && newPassword)) {
      alert("wrong details");
    }
    const reset = await axios.patch(`http://localhost:8080/users/reset`, resetData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-100 to-yellow-100">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-[400px]">
        <h1 className="text-3xl font-semibold text-center text-orange-600 mb-6">
          Reset Password
        </h1>

        <form onSubmit={resetHandle} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter Email"
            value={email}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Old Password"
            value={oldPassword}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            onChange={(e) => setOldPassword(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter New Password"
            value={newPassword}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <button
            type="submit"
            className="mt-2 w-full py-2 bg-orange-500 text-white font-medium rounded-md hover:bg-orange-700 transition duration-300"
          >
            Reset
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

export default Reset;
