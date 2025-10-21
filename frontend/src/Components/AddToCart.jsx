import axios from "axios";
import React, { useEffect, useState } from "react";

const AddToCart = () => {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    stock: "",
    image: "",
    Dimensions: "",
    Quantity: "",
    ManufacturingDate: "",
    Brand: "",
    Features: "",
    Condition: "",
    Apple: "",
    Warranty: "",
    FreeDelivery: "",
    EcoFriendly: "",
    DiscountAvailable: "",
  });

  const [data, setData] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const addToCartHandle = async (e) => {
    e.preventDefault();
    const addToCartApi = await axios.post(
      `http://127.0.0.1:8080/users/addToCart`,
      product
    );
    setData((prev) => [...prev, addToCartApi.data.item]);
    console.log(`>`, data);

    setShowCart(false);
    setProduct({
      name: "",
      price: "",
      description: "",
      category: "",
      stock: "",
      image: "",
      Dimensions: "",
      Quantity: "",
      ManufacturingDate: "",
      Brand: "",
      Features: "",
      Condition: "",
      Apple: "",
      Warranty: "",
      FreeDelivery: "",
      EcoFriendly: "",
      DiscountAvailable: "",
    });
  };

  const handleChange = (e) => {
    let { name, value } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const getAllCartHandle = async (e) => {
    e.preventDefault();
    const getCart = await axios.get(`http://127.0.0.1:8080/users/getCart`);
    setData(getCart.data.items);
    setShowCart(true);
  };

  const deleteHandle = async (id) => {
    try {
      const res = await axios.delete(
        `http://localhost:8080/users/delete/${id}`
      );
      alert("Deleted successfully");
      setData((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.log("delete error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      <div className="w-full flex justify-end mb-6">
        <button
          onClick={showCart ? () => setShowCart(false) : getAllCartHandle}
          className="px-6 py-2 bg-gray-700 hover:bg-gray-900 text-white font-semibold rounded-lg shadow transition"
        >
          {showCart ? "Add Cart" : "All Cart"}
          <span> {data.length}</span>
        </button>
      </div>

      {showCart ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
          {data.map((item) => (
            <div
              key={item._id}
              className="bg-white p-6 rounded-xl shadow-md flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold mb-2">{`Product Name: ${item.name}`}</h3>
                <p className="text-gray-700 mb-1">{`Price: ₹${item.price}`}</p>
                <p className="text-gray-700 mb-1">{`Description: ${item.description}`}</p>
                <p className="text-gray-700 mb-1">{`Category: ${item.category}`}</p>
                <p className="text-gray-700 mb-2">{`In Stock: ${item.stock}`}</p>
                <img src={item.image} alt="" />
                <p className="text-gray-700 mb-2">{`Dimensions: ${item.Dimensions}`}</p>
                <p className="text-gray-700 mb-2">{`Quantity: ${item.Quantity}`}</p>
                <p className="text-gray-700 mb-2">{`Dimensions: ${item.Dimensions}`}</p>
                <p className="text-gray-700 mb-2">{`Manufacturing Date: ${item.ManufacturingDate}`}</p>
                <p className="text-gray-700 mb-2">{`Brand: ${item.Brand}`}</p>
                <p className="text-gray-700 mb-2">{`Features: ${item.Features}`}</p>
                <p className="text-gray-700 mb-2">{`Condition: ${item.Condition}`}</p>
              </div>
              <button
                onClick={() => deleteHandle(item._id)}
                className="mt-3 bg-red-500 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      ) : (
        <form
          onSubmit={addToCartHandle}
          className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md flex flex-col gap-4"
        >
          <h1 className="text-3xl font-bold text-center mb-6">Add To Cart</h1>
          <input
            type="text"
            placeholder="Product Name"
            value={product.name}
            name="name"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="number"
            placeholder="Price"
            value={product.price}
            name="price"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <textarea
            placeholder="Enter product description..."
            value={product.description}
            name="description"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
          ></textarea>
          <input
            type="text"
            placeholder="image"
            value={product.image}
            name="image"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="text"
            placeholder="dimension"
            value={product.Dimensions}
            name="Dimensions"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <select
            name="category"
            value={product.category}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Select Category</option>
            <option value="Beauty">Beauty</option>
            <option value="Electronics">Electronics</option>
            <option value="Furniture">Furniture</option>
            <option value="Fashion">Fashion</option>
            <option value="Food">Food</option>
          </select>
          <input
            type="number"
            placeholder="Quantity"
            value={product.Quantity}
            name="Quantity"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          Manufacturing Date
          <input
            type="date"
            placeholder="Manufacturing Date"
            value={product.ManufacturingDate}
            name="ManufacturingDate"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <label>
            <h1>Brand</h1>
            <input
              type="radio"
              name="Brand"
              value="Apple"
              onChange={handleChange}
              className="mr-2"
            />
            Apple
          </label>
          <label>
            <input
              type="radio"
              name="Brand"
              value="Samsung"
              onChange={handleChange}
              className="mr-2"
            />
            Samsung
          </label>
          <label>
            <input
              type="radio"
              name="Brand"
              value="NIke"
              onChange={handleChange}
              className="mr-2"
            />
            Nike
          </label>
          <label>
            <input
              type="radio"
              name="Brand"
              value="Local"
              onChange={handleChange}
              className="mr-2"
            />
            Local
          </label>
          <div className="flex flex-col gap-3">
            <h1>Features</h1>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                value="Warranty"
                name="Features"
                onChange={handleChange}
                className="w-5 h-5 border rounded focus:ring-2 focus:ring-blue-400"
              />
              Warranty
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                value="FreeDelivery"
                name="Features"
                onChange={handleChange}
                className="w-5 h-5 border rounded focus:ring-2 focus:ring-blue-400"
              />
              Free Delivery
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                value="EcoFriendly"
                name="Features"
                onChange={handleChange}
                className="w-5 h-5 border rounded focus:ring-2 focus:ring-blue-400"
              />
              Eco-Friendly
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                value="DiscountAvailable"
                name="Features"
                onChange={handleChange}
                className="w-5 h-5 border rounded focus:ring-2 focus:ring-blue-400"
              />
              Discount Available
            </label>
          </div>
          {/* <input
            type="text"
            placeholder="Condition"
            value={product.Condition}
            name="Condition"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          /> */}

           <label>
            <h1>Condition</h1>
            <input
              type="radio"
              name="Condition"
              value="New"
              onChange={handleChange}
              className="mr-2"
            />
            New
          </label>

           <label>
            <input
              type="radio"
              name="Condition"
              value="Refurnished"
              onChange={handleChange}
              className="mr-2"
            />
            Refurnished
          </label>

           <label>
            <input
              type="radio"
              name="Condition"
              value="Used"
              onChange={handleChange}
              className="mr-2"
            />
            Used
          </label>

          <input
            type="text"
            placeholder="Stock"
            value={product.stock}
            name="stock"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button className="mt-4 bg-green-500 hover:bg-green-700 text-white font-semibold py-3 rounded-lg shadow transition">
            Submit
          </button>
        </form>
      )}
    </div>
  );
};

export default AddToCart;
