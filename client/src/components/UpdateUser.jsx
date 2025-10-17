import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import {useNavigate} from 'react-router-dom'

const UpdateUser = () => {
    const {id} = useParams()
    
     const [editname,setEditname] =useState("");
    const [editemail,setEditemail] = useState("");
    const [editimage,setEditimage] = useState(null);
     const navigate = useNavigate();
   
    
      

      const fetchuser = async()=>{
      const response = await axios.get(`http://localhost:3000/user/oneuser/${id}`)

      
const userData = response.data.user;
setEditname(userData.name);
setEditimage(userData.image);
setEditemail(userData.email)
      }
      useEffect(()=>{
        fetchuser()
      },[id]);
      

      const handleUpdate = async (e)=>{
        e.preventDefault()
        const formdata =  new FormData();
        formdata.append('editname',editname);
        if (editimage instanceof File) {
      formdata.append('editimage', editimage);
    }
        formdata.append('editemail' , editemail)
        const response  = await axios.put(`http://localhost:3000/user/updateuser/${id}`,formdata);

     
        console.log(response.data.message)
          navigate('/admin')

      }

  return (
    <div>
        <h1>Welcome Admin </h1>
          
          <h2>Update User</h2>

      <form  onSubmit={handleUpdate}  encType='multipart/form-data'>
        <div>
          <label>Name:</label>
          <input   type="text" 
            name="name"
            value={editname}
            onChange={(e)=>setEditname(e.target.value)}
          
          />
        </div>

        <div>
          <label>Email:</label>
          <input 
            type="email"
            name="email"
            value={editemail}
           onChange={(e)=>setEditemail(e.target.value)}
          />
        </div>

        <div>
          <label>Image:</label><br />
          {editimage && (
            <img 
              src={`http://localhost:3000/upload/${editimage}`} 
              width="100" 
              alt="user"
              style={{ marginBottom: '10px' }}
            />
          )}
          <input type="file" name="image" onChange={(e)=>setEditimage(e.target.files[0])} />
        </div>

        <button type="submit">Update</button>
      </form>
    </div>
   
  )
}

export default UpdateUser
