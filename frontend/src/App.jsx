import React, { useState } from "react";
import AllData from "./Components/AllData";
import Signup from "./Components/Signup";
import Login from "./Components/Login";
import Update from "./Components/Update";
import FindOne from "./Components/FindOne";
import Delete from "./Components/Delete";
import Insert from "./Components/Insert";
import Reset from "./Components/Reset";

const App = () => {
  const [activeTab, setActiveTab] = useState("alldata"); 

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Crud Operation on UI</h1>

      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setActiveTab("alldata")}
          className={`px-4 py-2 rounded-md font-semibold cursor-pointer ${
            activeTab === "alldata"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-black"
          }`}
        >
          All Data
        </button>

        <button
          onClick={() => setActiveTab("update")}
          className={`px-4 py-2 rounded-md font-semibold cursor-pointer ${
            activeTab === "update"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-black"
          }`}
        >
          Update
        </button>

        <button
          onClick={() => setActiveTab("signup")}
          className={`px-4 py-2 rounded-md font-semibold ${
            activeTab === "signup"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-black"
          }`}
        >
          Signup
        </button>

        <button
          onClick={() => setActiveTab("login")}
          className={`px-4 py-2 rounded-md font-semibold cursor-pointer ${
            activeTab === "login"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-black"
          }`}
        >
          Login
        </button>

         <button
          onClick={() => setActiveTab("insert")}
          className={`px-4 py-2 rounded-md font-semibold cursor-pointer ${
            activeTab === "insert"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-black"
          }`}
        >
          Insert
        </button>

          <button
          onClick={() => setActiveTab("FindOne")}
          className={`px-4 py-2 rounded-md font-semibold cursor-pointer ${
            activeTab === "FindOne"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-black"
          }`}
        >
          FindOne
        </button>


         <button
          onClick={() => setActiveTab("delete")}
          className={`px-4 py-2 rounded-md font-semibold cursor-pointer ${
            activeTab === "delete"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-black"
          }`}
        >
          Delete
        </button>


        
         <button
          onClick={() => setActiveTab("reset")}
          className={`px-4 py-2 rounded-md font-semibold cursor-pointer ${
            activeTab === "delete"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-black"
          }`}
        >
          Reset
        </button>


        

      </div>

      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
        {activeTab === "alldata" && <AllData />}
        {activeTab === "update" && <Update />}
        {activeTab === "signup" && <Signup />}
        {activeTab === "login" && <Login />}
        {activeTab === "insert" && <Insert />}
        {activeTab === "FindOne" && <FindOne />}
        {activeTab === "delete" && <Delete />}
        {activeTab === "reset" && <Reset />}
      </div>
    </div>
  );
};

export default App;
