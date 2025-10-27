import axios from "axios";
import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const BmiCalculater = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category,setCategory] = useState('');
  const navigate = useNavigate();

  const bmiHandle = async (e) => {
    e.preventDefault();
    const fetchData = await axios.post(`http://127.0.0.1:8080/users/bmi`, {
      height,
      weight,
    });

    if(fetchData.data>18.5 && fetchData.data<24.9){
      console.log(`Normal Weight`);
      setCategory(`Normal Weight`)
    }else if(fetchData.data<18.5){
      console.log(`Low Weight`)
      setCategory(`Low Weight`)
    }else if(fetchData.data>30){
      console.log(`Obese`)
      setCategory(`Obese`)
    }

    console.log(`>>>>>>>>>`, fetchData);
    setBmi(fetchData.data);
    setHeight("");
    setWeight("");
  };



  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <form
        className="border p-12 rounded-sm shadow-amber-400 bg-zinc-300"
        onSubmit={bmiHandle}
      >
        <h1 className="text-3xl italic underline mb-5 shadow-amber-700">BMI Calculater</h1>
        <br />

        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          className="p-2 border rounded-sm text-red-500"
        />
        <br />
        <br />

        <input
          type="text"
          placeholder="Weight (Kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          className="p-2 border rounded-sm text-red-500"
        />

        <br />
        <br />

        <center>
          <button className="px-5 py-2 bg-blue-400 hover:bg-blue-800 cursor-pointer rounded-xl">
            Calculate BMI
          </button>
        </center>
      </form>

      <br />
      <p>{bmi && `Your BMI is ${bmi}`}</p>

      <p className="mt-2">{category}</p>
      <br />

      <button
      className="px-5 py-2 cursor-pointer rounded-sm bg-red-200 hover:bg-red-300"
      onClick={()=>navigate(-1)}
      >Back</button>

    </div>
  );
};

export default BmiCalculater;
