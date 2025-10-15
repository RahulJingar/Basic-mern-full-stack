import { useState } from "react";
import axios from "axios";

const Update = () => {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [updated, setUpdated] = useState("");

  const updateHandle = async (e) => {
    e.preventDefault();
    const data = { name, phone, email, password };

    try {
      const response = await axios.put(
        `http://localhost:8080/users/update/${id}`,
        data
      );
      setUpdated(response.data);
      setId('');
      setName('');
      setPhone('');
      setEmail('');
      setPassword('');
      alert("user updated successfully!!!!");
    } catch (err) {
      console.error(">>>>>error>>>>>>>", err);
    }
  };

  return (
    <div>
      <center>
        <form onSubmit={updateHandle}>
        <input
          type="text"
          placeholder="Enter Id"
          value={id}
          className="border p-1 rounded-sm"
          onChange={(e) => setId(e.target.value)}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          className="border p-1 rounded-sm"
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />


        <input
          type="number"
          placeholder="Enter Phone"
          value={phone}
          className="border p-1 rounded-sm"
          onChange={(e) => setPhone(e.target.value)}
        />
        <br /><br />


        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          className="border p-1 rounded-sm"
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />


        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          className="border p-1 rounded-sm"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />


        <button className="px-5 py-2 bg-yellow-400 hover:bg-yellow-700 cursor-pointer rounded-sm">Update</button>
      </form>
      </center>
    </div>
  );
};

export default Update;