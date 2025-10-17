import React from 'react'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useState } from 'react';
import axios from 'axios';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
const Admin = () => {    
    const {user,logout} = useContext(AuthContext);
    
    const [data , setPerson] = useState([]);

    const fetchusers= async ()=>{
  
        const response= await axios.get("http://localhost:3000/user/alluser");

       
        setPerson(response.data.users)


    }

    
    useEffect(()=>{
        fetchusers()
    },[data])

    const handleDelete = async(id)=>{

  const response = await axios.get(`http://localhost:3000/user/deleteuser/${id}`)

  console.log(response.data.message);
    }



  return (
    <div>
        <h1>Welcome Admin {user?.name}</h1>
          <button onClick={logout}>Logout</button>
       <table border="1" cellPadding="10" cellSpacing="0" style={{ width: '100%', textAlign: 'left' }}>
        <thead style={{ backgroundColor: '#f2f2f2' }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map((person,idx) => (
            <tr key={idx}>
              <td>{idx + 1}</td>
              <td>{person.name}</td>
              <td>{person.email}</td>
              <td><img src={`http://localhost:3000/upload/${person.image}`} width={100} alt="" /></td>
              <td>
                
                 <Link  to={`update/${person._id}`} > Edit</Link>
                <button 
                  onClick={() => handleDelete(person._id)} 
                  style={{ backgroundColor: '#f44336', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Admin
