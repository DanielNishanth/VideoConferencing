
import { useState } from "react"
import { Link } from "react-router-dom"

function CreateMeeting() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [duration, setDuration] = useState("30")

  function handleSubmit(e) {
    e.preventDefault()
    alert("Meeting created successfully!")
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/dashboard" className="auth-logo">
          ConnectMeet
        </Link>

        <h1>Create Meeting</h1>
        <p className="auth-subtitle">
          Enter your meeting details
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

          <label>Description</label>
          <div className="input-box">
            <textarea
              placeholder="Enter meeting description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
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

          <label>Duration</label>
          <div className="input-box">
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            >
              <option value="15">15 Minutes</option>
              <option value="30">30 Minutes</option>
              <option value="60">1 Hour</option>
              <option value="90">1 Hour 30 Minutes</option>
            </select>
          </div>

          <button type="submit" className="auth-submit">
            Create Meeting
          </button>
        </form>

        <p className="auth-switch">
          <Link to="/dashboard">Back to Dashboard</Link>
        </p>
      </div>
    </div>
  )
}

export default CreateMeeting
