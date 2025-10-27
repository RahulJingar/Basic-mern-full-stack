import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

const AllData = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8080/users/getData");
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error.message);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const getHandle = (e) => {
    e.preventDefault();
    navigate("/getOne");
  };
  const forgetHandle = (e) => {
    e.preventDefault();
    navigate("/forget");
  };
  const insertHandle = (e) => {
    e.preventDefault();
    navigate("/insert");
  };
  const resetHandle = (e) => {
    e.preventDefault();
    navigate("/reset");
  };
  const deleteHandle = (e) => {
    e.preventDefault();
    navigate("/delete");
  };
  const sortHandle = (e) => {
    e.preventDefault();
    navigate("/sort");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Top Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        <button
          onClick={getHandle}
          className="px-6 py-2 bg-green-500 text-white font-semibold rounded-lg shadow hover:bg-green-700 transition"
        >
          GetOne
        </button>
        <button
          onClick={forgetHandle}
          className="px-6 py-2 bg-red-500 text-white font-semibold rounded-lg shadow hover:bg-red-700 transition"
        >
          Forget
        </button>
        <button
          onClick={insertHandle}
          className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
        >
          Insert
        </button>
        <button
          onClick={resetHandle}
          className="px-6 py-2 bg-yellow-500 text-white font-semibold rounded-lg shadow hover:bg-yellow-700 transition"
        >
          Reset
        </button>
        <button
          onClick={deleteHandle}
          className="px-6 py-2 bg-pink-500 text-white font-semibold rounded-lg shadow hover:bg-pink-700 transition"
        >
          Delete
        </button>
        <button
          onClick={sortHandle}
          className="px-6 py-2 bg-purple-500 text-white font-semibold rounded-lg shadow hover:bg-purple-700 transition"
        >
          Sorting Data
        </button>

        <button
          onClick={() => navigate("/login")}
          className="px-6 py-2 bg-red-800 text-white font-semibold rounded-lg shadow hover:bg-purple-700 transition"
        >
          Logout
        </button>

        <button
          onClick={() => navigate("/addToCart")}
          className="px-6 py-2 bg-red-800 text-white font-semibold rounded-lg shadow hover:bg-purple-700 transition"
        >
          Add To Cart
        </button>

        <button
          onClick={() => navigate("/bmiCalculater")}
          className="px-6 py-2 bg-red-800 text-white font-semibold rounded-lg shadow hover:bg-purple-700 transition"
        >
          Bmi Calculater
        </button>

        <button
          onClick={() => navigate("/newDate")}
          className="px-6 py-2 bg-red-800 text-white font-semibold rounded-lg shadow hover:bg-purple-700 transition"
        >
          New Date
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((item) => (
          <div
            key={item._id}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
          >
            <p className="text-gray-400 text-sm mb-2">{`ID: ${item._id}`}</p>
            <h3 className="text-xl font-bold text-gray-800 mb-1">{`Name: ${item.name}`}</h3>
            <h3 className="text-gray-700 mb-1">{`Phone: ${item.phone}`}</h3>
            <h3 className="text-gray-700 mb-1">{`Email: ${item.email}`}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllData;
