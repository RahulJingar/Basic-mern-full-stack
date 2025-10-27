import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";

const SortData = () => {
  const [products, setProducts] = useState([]);
  const [sortOrder, setSortOrder] = useState(""); 
  const navigate = useNavigate();

  const fetchSortedData = async (type) => {
    try {
      setSortOrder(type);
      console.log(type, ">>>>>>>>>>>>>order");

      const response = await axios.post(
        "http://127.0.0.1:8080/users/sortData",
        {
          sort: type,
        }
      );

      console.log("response>>>>>", response.data.data);
      setProducts(response.data.data); 
    } catch (error) {
      console.error("error", error);
    }
  };

  useEffect(() => {
    fetchSortedData("lowtohigh");
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-center">
        🛍️ Product Sorting
      </h2>

      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => fetchSortedData("lowtohigh")}
          className={`px-4 py-2 rounded-lg text-white cursor-pointer ${
            sortOrder === "lowtohigh" ? "bg-blue-600" : "bg-gray-600"
          }`}
        >
          Low to High
        </button>

        <button
          onClick={() => fetchSortedData("hightolow")}
          className={`px-4 py-2 rounded-lg text-white cursor-pointer ${
            sortOrder === "hightolow" ? "bg-blue-600" : "bg-gray-600"
          }`}
        >
          High to Low
        </button>

          <button
          onClick={() => navigate(-1)}
          className={`px-4 py-2 rounded-lg text-white cursor-pointer ${
            sortOrder === "hightolow" ? "bg-blue-600" : "bg-red-600"
          }`}
        >
          Back
        </button>


      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item._id}
              className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition-all duration-300"
            >
              <h3 className="font-semibold text-lg mb-2">{`Id: ${item.id}`}</h3>
              <h3 className="font-semibold text-lg mb-2">{`Title: ${item.title}`}</h3>
              <img src={item.image} width={150} />
              <p className="text-gray-500 mb-1">{`Category: ${item.category}`}</p>
              <p className="text-blue-600 font-bold">{`Price: ₹ ${item.price}`}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600">No products found.</p>
      )}
    </div>
  );
};

export default SortData;
