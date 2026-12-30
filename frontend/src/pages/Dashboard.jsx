
import { Link, useNavigate } from "react-router-dom"

function Dashboard() {
  const navigate = useNavigate()

  const upcomingMeetings = [
    {
      id: "CM101",
      title: "Team Discussion",
      date: "January 2, 2027",
      time: "10:00 AM",
    },
    {
      id: "CM102",
      title: "Project Review",
      date: "January 3, 2027",
      time: "2:00 PM",
    },
  ]

  const previousMeetings = [
    {
      id: "CM099",
      title: "College Meeting",
      date: "December 28, 2026",
      duration: "30 minutes",
    },
  ]

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn")
    navigate("/")
  }

  return (
    <div className="dashboard-page">

      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome to ConnectMeet</p>

        <button onClick={handleLogout}>
          Logout
        </button>
      </header>

      <div className="dashboard-actions">
        <Link to="/create-meeting">Create Meeting</Link>
        <Link to="/join-meeting">Join Meeting</Link>
        <Link to="/schedule-meeting">Schedule Meeting</Link>
        <Link to="/meeting-history">Meeting History</Link>
        <Link to="/profile">My Profile</Link>
      </div>

      <section className="dashboard-section">
        <h2>Upcoming Meetings</h2>

        {upcomingMeetings.map((meeting) => (
          <div className="meeting-card" key={meeting.id}>
            <h3>{meeting.title}</h3>
            <p>Meeting ID: {meeting.id}</p>
            <p>Date: {meeting.date}</p>
            <p>Time: {meeting.time}</p>
          </div>
        ))}
      </section>

      <section className="dashboard-section">
        <h2>Previous Meetings</h2>

        {previousMeetings.map((meeting) => (
          <div className="meeting-card" key={meeting.id}>
            <h3>{meeting.title}</h3>
            <p>Meeting ID: {meeting.id}</p>
            <p>Date: {meeting.date}</p>
            <p>Duration: {meeting.duration}</p>
          </div>
        ))}
      </section>

    </div>
  )
}

export default Dashboard
