import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Signup from './Pages/Signup'
import Forgetpassword from './Pages/Forgetpassword'
import Homepage from './Pages/Homepage'
import Login from './Pages/Login'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Signup/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/forgetpassword' element={<Forgetpassword/>}/>
        <Route path='/home' element={<Homepage/>}/>
      </Routes>
    </div>
  )
}

export default App
