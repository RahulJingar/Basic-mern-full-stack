import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

const Delete = () => {
  const [id, setId] = useState("");
  const navigate = useNavigate();

  const deleteHandle = async (e) => {
    e.preventDefault();
    if (id) {
      alert("Delete successfully");
    }

    const deleteId = await axios.delete(`http://localhost:8080/users/remove/${id}`);
    console.log(">>>>>deleteId>>>>>>", deleteId);
    setId("");
  };

  const backHandle = (e) => {
    e.preventDefault();
    navigate(-1);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <form className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-4">
          Delete User
        </h2>

        <input
          type="text"
          placeholder="Enter Delete Id"
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="w-full p-3 mb-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
        />

        <button
          onClick={deleteHandle}
          className="w-full bg-red-500 text-white font-semibold py-3 rounded-lg shadow hover:bg-red-700 transition"
        >
          Delete
        </button>

        <button
          onClick={backHandle}
          className="w-full bg-gray-500 text-white font-semibold py-3 rounded-lg shadow hover:bg-gray-700 transition"
        >
          Back
        </button>
      </form>
    </div>
  );
};

export default Delete;
