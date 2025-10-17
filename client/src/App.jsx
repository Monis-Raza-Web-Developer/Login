import React, { useEffect } from 'react'
import RegisterUser from './components/RegisterUser'
import {BrowserRouter,Routes,Route, useParams} from 'react-router-dom'
import LoginUser from './components/LoginUser'
import Home from './components/Home'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Admin from './components/Admin'
import UpdateUser from './components/UpdateUser'

const App = () => {
  
  return (
    
      <AuthProvider>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={  <ProtectedRoute> <Home/> </ProtectedRoute>}></Route>
        <Route path='/register' element={<RegisterUser/>}></Route>
        <Route path='/login' element={<LoginUser/>}></Route>
           <Route path='/admin' element={ <ProtectedRoute> <Admin/></ProtectedRoute>  }></Route>
             <Route path='admin/update/:id' element={  <ProtectedRoute><UpdateUser/></ProtectedRoute>  }></Route>
          
           
      </Routes>
      </BrowserRouter>
      </AuthProvider>
   
  )
}

export default App
