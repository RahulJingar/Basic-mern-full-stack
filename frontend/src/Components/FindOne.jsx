import React, { useState } from 'react'
import axios from 'axios';

const FindOne = () => {


  const [id,setId] = useState('');
  const [data,setData] = useState('');

  const findHandle = async (e) => {
    e.preventDefault();

    const findId = await axios.get(`http://127.0.0.1:8080/users/getOne/${id}`);
    setData(findId.data);
    console.log(`>>>>>findId>>`,findId)

  }

  return (
    <div>
      <form onSubmit={findHandle}>
        <center>
            <input 
        type="text" 
        placeholder='Enter Id'
        value={id}
        className='border p-1 rounded-sm'
        onChange={(e)=>setId(e.target.value)}
        />
        <br /><br />

        <button className='px-5 py-2 bg-green-400 hover:bg-green-800 cursor-pointer rounded-sm'>Find</button>
        </center>
      </form>

      <div>
          {data && 
          <div className='border p-5 mb-5 mt-5'>
            <h4>{`Name: ${data.name}`}</h4>
            <h4>{`Phone: ${data.phone}`}</h4>
            <h4>{`Email: ${data.email}`}</h4>
            <h4>{`Password: ${data.password}`}</h4>
          </div>}
      </div>

    </div>
  )
}

export default FindOne
