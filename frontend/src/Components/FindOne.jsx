import React, { useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router';

const FindOne = () => {
  const [id, setId] = useState('');
  const [data, setData] = useState('');
  const navigate = useNavigate();

  const findHandle = async (e) => {
    e.preventDefault();
    const findId = await axios.get(`http://127.0.0.1:8080/users/getOne/${id}`);
    setData(findId.data);
    console.log('>>>>>findId>>', findId);
  };

  const backHandle = (e) => {
    e.preventDefault();
    navigate(-1);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-green-100 px-6 py-8">
      
      {/* Form Card */}
      <form
        onSubmit={findHandle}
        className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md flex flex-col gap-5 border border-gray-100 transition-transform hover:scale-[1.01]"
      >
        <h2 className="text-3xl font-extrabold text-center text-green-700 mb-3 tracking-wide">
          🔍 Find User
        </h2>

        <input
          type="text"
          placeholder="Enter User ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="border border-gray-300 rounded-xl p-3 w-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400 transition"
        />

        <button
          className="bg-green-500 hover:bg-green-600 active:scale-95 text-white font-semibold py-3 rounded-xl shadow-md transition-all duration-300"
        >
          Find
        </button>
      </form>

      <button
      onClick={backHandle}
        className="mt-6 w-full max-w-md bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-xl shadow transition duration-300"
      >
         Back
      </button>

      {/* Result Card */}
      {data && (
        <div className="mt-10 bg-white shadow-xl rounded-2xl p-6 w-full max-w-md border-l-4 border-green-500 transition-all duration-300">
          <h3 className="text-2xl font-semibold text-gray-800 mb-3 text-center">
            User Details
          </h3>
          <div className="space-y-2 text-gray-700">
            <p><span className="font-semibold">Name:</span> {data.name}</p>
            <p><span className="font-semibold">Phone:</span> {data.phone}</p>
            <p><span className="font-semibold">Email:</span> {data.email}</p>
            <p><span className="font-semibold">Password:</span> {data.password}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default FindOne;
