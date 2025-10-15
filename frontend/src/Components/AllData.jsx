import React from 'react'
import axios from 'axios';
import { useEffect } from 'react';
import { useState } from 'react';

const AllData = () => {

    const [users, setUsers] = useState([]);


  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8080/users/getData");
      setUsers(response.data);
      console.log("Fetched users:", response.data);
    } catch (error) {
      console.error("Error fetching users:", error.message);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
     <div>
      <center>
         {users.map((item,index)=>(
        <div key={index}
        className='border p-2 w-1/1.5 mb-5 rounded-lg'
        >
          <br />
          <p>{`Id: ${item._id}`}</p>
          <h3>{`Name: ${item.name}`}</h3>
          <h3>{`Phone: ${item.phone}`}</h3>
          <h3>{`Email: ${item.email}`}</h3>
          <h3>{`Password: ${item.password}`}</h3>
          <br />
        </div>
        
      ))}
      </center>
     </div>
  )
}

export default AllData
