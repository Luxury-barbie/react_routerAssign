import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './Signup.css' 

const Signup = () => {
  const navigate = useNavigate()

  const handleSignup = (e) => {
    e.preventDefault()
    navigate("/login")
  }

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h1>Create Account</h1>
        <form onSubmit={handleSignup}>
          <input type='text' placeholder='First Name' required />
          <input type='text' placeholder='Last Name' required />
          <input type='text' placeholder='Username' required />
          <input type='email' placeholder='Email' required />
          <input type='password' placeholder='Password' required />
          <input type='password' placeholder='Confirm Password' required />
          <button type='submit'>Sign Up</button>
        </form>
        <p className="login-link">
          Already have an account? <Link to='/login'>Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Signup
