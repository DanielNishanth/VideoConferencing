
import { useState } from "react"
import { Link } from "react-router-dom"

function JoinMeeting() {
  const [meetingId, setMeetingId] = useState("")
  const [displayName, setDisplayName] = useState("")

  function handleSubmit(e) {
    e.preventDefault()
    alert("Meeting joining feature will be connected soon!")
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/dashboard" className="auth-logo">
          ConnectMeet
        </Link>

        <h1>Join Meeting</h1>
        <p className="auth-subtitle">
          Enter your meeting details
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>Meeting ID</label>
          <div className="input-box">
            <input
              type="text"
              placeholder="Enter meeting ID"
              value={meetingId}
              onChange={(e) => setMeetingId(e.target.value)}
              required
            />
          </div>

          <label>Display Name</label>
          <div className="input-box">
            <input
              type="text"
              placeholder="Enter your name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-submit">
            Join Meeting
          </button>
        </form>

        <p className="auth-switch">
          <Link to="/dashboard">Back to Dashboard</Link>
        </p>
      </div>
    </div>
  )
}

export default JoinMeeting
