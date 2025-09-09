import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './Login.css'

const Login = () => {
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    navigate('/home')
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Welcome Back</h1>
        <p className="subtitle">Please log in to your account</p>

        <form onSubmit={handleLogin}>
          <input type="email" placeholder="Enter your email" required />
          <input type="password" placeholder="Enter your password" required />
          <button type="submit">Login</button>
        </form>

        <div className="login-links">
          <Link to="/forgetpassword">Forgot password?</Link>
          <span> | </span>
          <Link to="/">Create an account</Link>
        </div>
      </div>
    </div>
  )
}

export default Login
