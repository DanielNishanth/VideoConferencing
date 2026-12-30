
import { Link } from "react-router-dom"

function MeetingHistory() {
  const meetings = [
    {
      id: "CM099",
      title: "College Meeting",
      date: "December 28, 2026",
      duration: "30 Minutes"
    },
    {
      id: "CM098",
      title: "Project Discussion",
      date: "December 25, 2026",
      duration: "45 Minutes"
    },
    {
      id: "CM097",
      title: "Team Meeting",
      date: "December 20, 2026",
      duration: "1 Hour"
    }
  ]

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Meeting History</h1>
          <p>View your previous meetings</p>
        </div>

        <Link to="/dashboard" className="dashboard-btn">
          Back to Dashboard
        </Link>
      </div>

      <div className="dashboard-section">
        <h2>Previous Meetings</h2>

        <div className="meeting-list">
          {meetings.map((meeting) => (
            <div className="meeting-card" key={meeting.id}>
              <div>
                <h3>{meeting.title}</h3>
                <p>Meeting ID: {meeting.id}</p>
                <p>Date: {meeting.date}</p>
                <p>Duration: {meeting.duration}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MeetingHistory
