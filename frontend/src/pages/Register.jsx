
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Video, User, Mail, Lock, Eye, EyeOff } from "lucide-react"

function Register() {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleRegister = () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      alert("Please fill all fields")
      return
    }

    localStorage.setItem("userName", name)
    localStorage.setItem("userEmail", email)
    localStorage.setItem("userPassword", password)

    alert("Registration successful! Please login.")

    navigate("/login")
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <Link to="/" className="auth-logo">
          <Video size={28} />
          ConnectMeet
        </Link>

        <h1>Create Account</h1>

        <p className="auth-subtitle">
          Join ConnectMeet and start connecting.
        </p>

        <div className="auth-form">

          <label>Full Name</label>
          <div className="input-box">
            <User size={19} />
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <label>Email Address</label>
          <div className="input-box">
            <Mail size={19} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <label>Password</label>
          <div className="input-box">
            <Lock size={19} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          <button
            type="button"
            className="auth-submit"
            onClick={handleRegister}
          >
            Create Account
          </button>

        </div>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  )
}

export default Register
