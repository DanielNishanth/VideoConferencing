
import { useState } from "react"
import { Link } from "react-router-dom"

function ScheduleMeeting() {
  const [title, setTitle] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [participants, setParticipants] = useState("")

  function handleSubmit(e) {
    e.preventDefault()
    alert("Meeting scheduled successfully!")
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/dashboard" className="auth-logo">
          ConnectMeet
        </Link>

        <h1>Schedule Meeting</h1>
        <p className="auth-subtitle">
          Plan your next meeting
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>Meeting Title</label>
          <div className="input-box">
            <input
              type="text"
              placeholder="Enter meeting title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <label>Date</label>
          <div className="input-box">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <label>Time</label>
          <div className="input-box">
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </div>

          <label>Participants (Email)</label>
          <div className="input-box">
            <input
              type="email"
              placeholder="Enter participant email"
              value={participants}
              onChange={(e) => setParticipants(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-submit">
            Schedule Meeting
          </button>
        </form>

        <p className="auth-switch">
          <Link to="/dashboard">Back to Dashboard</Link>
        </p>
      </div>
    </div>
  )
}

export default ScheduleMeeting
