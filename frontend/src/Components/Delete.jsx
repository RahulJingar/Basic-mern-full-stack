import React, { useState } from 'react'
import axios from 'axios';

const Delete = () => {


  const [id,setId] = useState('');

  const deleteHandle = async (e) => {
    e.preventDefault();
    if(id){
      alert('delete successfully')
    }

    const deleteId = await axios.delete(`http://localhost:8080/users/remove/${id}`)
    console.log(`>>>>>deleteId>>>>>>`,deleteId);
    setId('');

  }

  return (
    <div>
        <form onSubmit={deleteHandle}>
          <center>
          <input 
          type="text" 
          placeholder='Enter Delete Id'
          value={id}
          className='border p-1 rounded-sm'
          onChange={(e)=>setId(e.target.value)}
          />  

          <br /><br />

             <button className='px-5 py-2 bg-red-400 hover:bg-red-800 rounded-sm cursor-pointer'>Delete</button>  
          </center>

        </form>      
    </div>
  )
}

export default Delete
