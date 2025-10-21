import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router';

const NewDate = () => {

  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const dateHandle = (e) => {
    const selectedDate = e.target.value;
    setDate(selectedDate);

    const today = new Date();
    const chooseDate = new Date(selectedDate);

    if (chooseDate < today) {
      setMessage("This date is expired");
    } else {
      setMessage("This date is valid");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-600 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Select a Date</h1>

        <form className="mb-4">
          <input
            type="date"
            value={date}
            onChange={dateHandle}
            className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200"
          />
        </form>

        <p className={`text-lg font-medium mt-4 ${message}`}>
          {message}
        </p>
      <button 
      onClick={()=>navigate(-1)}
      className='px-5 py-2 bg-red-400 hover:bg-red-800 cursor-pointer rounded-sm mt-5'>Back</button>
      </div>


    </div>
  )
}

export default NewDate
