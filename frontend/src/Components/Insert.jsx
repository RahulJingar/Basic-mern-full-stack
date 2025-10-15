import React, { useState } from "react";
import axios from "axios";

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
      const response = await axios.post(`http://localhost:8080/users/insert`,data);
      setName('');
      setPhone('');
      setEmail('');
      setPassword('');
      console.log(`>>>response>>>>>`, response);
    } catch (error) {
      console.log(`error:`, error);
    }
  };

  return (
    <div>
      <center>
      <form onSubmit={createHandle}>

        <h1 className="text-3xl">Insert Data</h1>
        <br />

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          className="border p-1 rounded-sm"
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <br />

        <input
          type="text"
          placeholder="Enter Email"
          value={email}
          className="border p-1 rounded-sm"
          onChange={(e) => setEmail(e.target.value)}
          />
        <br />
        <br />

        <input
          type="text"
          placeholder="Enter Phone"
          value={phone}
          className="border p-1 rounded-sm"
          onChange={(e) => setPhone(e.target.value)}
          />

        <br />
        <br />

        <input
          type="text"
          placeholder="Enter Password"
          value={password}
          className="border p-1 rounded-sm"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <br />

        <button className="px-5 py-2 bg-green-400 hover:bg-green-800 rounded-sm cursor-pointer">
          Create
        </button>
      </form>
          </center>
    </div>
  );
};

export default Insert;
