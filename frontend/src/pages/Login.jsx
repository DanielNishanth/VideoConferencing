
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (e) => {
    e.preventDefault()

    const savedEmail = localStorage.getItem("userEmail")
    const savedPassword = localStorage.getItem("userPassword")

    if (!savedEmail || !savedPassword) {
      alert("Please create an account first.")
      navigate("/register")
      return
    }

    if (email === savedEmail && password === savedPassword) {
      localStorage.setItem("isLoggedIn", "true")
      navigate("/dashboard")
    } else {
      alert("Invalid email or password.")
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <Link to="/" className="auth-logo">
          ConnectMeet
        </Link>

        <h1>Welcome Back</h1>

        <p className="auth-subtitle">
          Login to your account
        </p>

        <form className="auth-form" onSubmit={handleLogin}>

          <label>Email Address</label>

          <div className="input-box">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>

          <div className="input-box">
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-submit">
            Login
          </button>

        </form>

        <p className="auth-switch">
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>

      </div>
    </div>
  )
}

export default Login
