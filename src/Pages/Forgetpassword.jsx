import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Forgetpassword.css'

const Forgetpassword = () => {
  const navigate = useNavigate()

  const handleForgetPassword = (e) => {
    e.preventDefault()
    navigate('/login')
  }

  return (
    <div className="fp-container">
      <div className="fp-box">
        <h1>Reset Password</h1>
        <p className="subtitle">Enter your new password below</p>

        <form onSubmit={handleForgetPassword}>
          <input type="password" placeholder="Create new password" required />
          <input type="password" placeholder="Confirm new password" required />
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  )
}

export default Forgetpassword
