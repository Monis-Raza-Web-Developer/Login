import axios from 'axios';
import React, { useContext } from 'react'
import { useState } from 'react'
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from "react-router-dom";

const LoginUser = () => {
 const { login } = useContext(AuthContext);
 const navigate = useNavigate();
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const handleLogin= async (e)=>{
        e.preventDefault()
        try{

            const response = await axios.post("http://localhost:3000/user/login" , {
                email,
                password
            });
            
      setEmail("");
      setPassword("");

login(response.data.registereduser)
if(response.data.registereduser.role == "admin"){
  navigate("/admin")
}
else if(response.data.registereduser.role == "client"){
  navigate("/")
}

        }
        catch(e){
            console.log(e)
        }
    }

  return (
    <div>
      <form  onSubmit={handleLogin} >
<h2>Log in Form</h2>




<label >Email:</label>
<input type="email" id="email" value={email} onChange={(e)=>setEmail(e.target.value)} name="email" required />




<label >Password:</label>
<input type="password" id="password" value={password} onChange={(e)=>setPassword(e.target.value)} name="password" required />



<button type="submit">Submit</button>
</form>
    </div>
  )
}

export default LoginUser
