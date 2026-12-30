
import { Video, Users, Clock, Globe } from "lucide-react"

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-content">

        <span className="section-label">ABOUT CONNECTMEET</span>

        <h2>
          Bringing people
          <span> closer through technology.</span>
        </h2>

        <p>
          ConnectMeet is a modern video conferencing platform
          designed to make online communication simple and
          effective. Whether you are working with a team,
          attending a meeting or connecting with friends,
          ConnectMeet makes every conversation easier.
        </p>

        <div className="about-points">
          <div>
            <Video />
            <span>Simple Video Meetings</span>
          </div>

          <div>
            <Users />
            <span>Easy Team Collaboration</span>
          </div>

          <div>
            <Clock />
            <span>Save Your Valuable Time</span>
          </div>

          <div>
            <Globe />
            <span>Connect From Anywhere</span>
          </div>
        </div>

      </div>

      <div className="about-visual">

        <div className="about-main-card">
          <div className="about-icon">
            <Video size={45} />
          </div>

          <h3>Meet Without Limits.</h3>

          <p>
            Your space for meaningful conversations
            and better collaboration.
          </p>

          <div className="about-decoration">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

      </div>

    </section>
  )
}

export default About
