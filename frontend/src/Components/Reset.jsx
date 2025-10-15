import axios from 'axios';
import React from 'react'
import { useState } from 'react'

const Reset = () => {

  const [email,setEmail] = useState('');
  const [oldPassword,setOldPassword] = useState('');
  const [newPassword,setNewPassword] = useState('');


  const resetData = {
    email,
    oldPassword,
    newPassword
  }

  if(!(email && oldPassword && newPassword)){
    alert('wrong details');
  }

  const resetHandle = async (e) => {
    e.preventDefault();
    const reset = await axios.patch(`http://localhost:8080/users/reset`,resetData);
  }

  return (
    <div>
      <form onSubmit={resetHandle}>
        <input 
        type="text" 
        placeholder='Enter Email'
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        />


        <input 
        type="text" 
        placeholder='Enter Old Password'
        value={oldPassword}
        onChange={(e)=>setOldPassword(e.target.value)}
        />


        <input 
        type="text" 
        placeholder='Enter New Password'
        value={newPassword}
        onChange={(e)=>setNewPassword(e.target.value)}
        />


        <button>Reset</button>

      </form>
    </div>
  )
}

export default Reset
