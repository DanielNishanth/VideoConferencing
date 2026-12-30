
import { Link } from "react-router-dom"
import { ArrowRight, Video, ShieldCheck, Users } from "lucide-react"

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">

        <div className="hero-badge">
          <span></span>
          Video Meetings Made Simple
        </div>

        <h1>
          Connect. Collaborate.
          <span> Communicate.</span>
        </h1>

        <p>
          Experience seamless video meetings with your team.
          Connect with anyone, anywhere, and make every
          conversation meaningful.
        </p>

        <div className="hero-buttons">
          <Link to="/register" className="primary-btn">
            Get Started <ArrowRight size={18} />
          </Link>

          <Link to="/login" className="secondary-btn">
            Join a Meeting
          </Link>
        </div>

        <div className="hero-info">
          <div>
            <Users size={19} />
            Easy Collaboration
          </div>

          <div>
            <ShieldCheck size={19} />
            Secure Meetings
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="video-card">
          <div className="video-placeholder">
            <Video size={65} />
            <h3>Your meetings, simplified.</h3>
            <p>Connect with people around the world.</p>
          </div>

          <div className="video-bottom">
            <span>ConnectMeet Room</span>
            <span className="live-dot">● LIVE</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
