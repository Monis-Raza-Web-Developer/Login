import React, { useState } from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'


const RegisterUser = () => {

  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [pimage,setPimage]=useState(null);
  const navigate = useNavigate()

  const handleRegister = async (e)=>{
       e.preventDefault()
       try{
        const formData = new FormData();
        formData.append('name',name);
        formData.append('email',email);
        formData.append('password',password);
        formData.append('pimage',pimage);


        const respanose = await axios.post("http://localhost:3000/user",formData)

        


        setEmail("");
        setName("");
        setPassword("")
        console.log(respanose)
        navigate('/login')

       }
       catch(e){
        console.log(e)
       }
  }

  return (
    <div>

<form  onSubmit={handleRegister} encType='multipart/form-data'>
<h2>Simple Form</h2>
<label >Name:</label>
<input type="text" id="name" value={name} onChange={(e)=>setName(e.target.value)} name="name" required />



<label >Email:</label>
<input type="email" id="email" value={email} onChange={(e)=>setEmail(e.target.value)} name="email" required />

<label>Profile picture</label>
<input type="file"  onChange={(e)=>setPimage(e.target.files[0])}  required />


<label >Password:</label>
<input type="password" id="password" value={password} onChange={(e)=>setPassword(e.target.value)} name="password" required />



<button type="submit">Submit</button>
</form>


     
    </div>
  )
}

export default RegisterUser
