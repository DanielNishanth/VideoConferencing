
import { useState } from "react"
import { Link } from "react-router-dom"

function Profile() {
  const [name, setName] = useState("Daniel")
  const [email, setEmail] = useState("daniel@example.com")
  const [editing, setEditing] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setEditing(false)
    alert("Profile updated successfully!")
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/dashboard" className="auth-logo">
          ConnectMeet
        </Link>

        <h1>My Profile</h1>
        <p className="auth-subtitle">Manage your account details</p>

        <div className="profile-image">
          <div className="profile-avatar">
            {name.charAt(0).toUpperCase()}
          </div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>Name</label>
          <div className="input-box">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={!editing}
              required
            />
          </div>

          <label>Email Address</label>
          <div className="input-box">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={!editing}
              required
            />
          </div>

          {editing ? (
            <button type="submit" className="auth-submit">
              Save Changes
            </button>
          ) : (
            <button
              type="button"
              className="auth-submit"
              onClick={() => setEditing(true)}
            >
              Edit Profile
            </button>
          )}
        </form>

        <p className="auth-switch">
          <Link to="/dashboard">Back to Dashboard</Link>
        </p>
      </div>
    </div>
  )
}

export default Profile
