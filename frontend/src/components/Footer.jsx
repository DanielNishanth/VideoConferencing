
import { Link } from "react-router-dom"
import { Video, Mail, Code, ArrowUp } from "lucide-react"

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>
            <Video size={24} />
            ConnectMeet
          </h2>

          <p>
            Connect with people, collaborate with teams,
            and communicate easily through video meetings.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <a href="/#features">Features</a>
          <a href="/#about">About</a>
        </div>

        <div className="footer-links">
          <h3>Account</h3>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <a href="mailto:connectmeet@gmail.com">
            <Mail size={18} />
            Email Us
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 ConnectMeet. All rights reserved.</p>

        <a href="#top" aria-label="Back to top">
          <ArrowUp size={20} />
        </a>
      </div>
    </footer>
  )
}

export default Footer
