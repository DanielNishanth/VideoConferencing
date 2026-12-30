
import {
  Video,
  MonitorUp,
  MessageCircle,
  ShieldCheck,
  ArrowUpRight
} from "lucide-react"

const features = [
  {
    icon: Video,
    title: "HD Video Meetings",
    description:
      "Enjoy smooth and clear video calls with your friends and team members."
  },
  {
    icon: MonitorUp,
    title: "Screen Sharing",
    description:
      "Share your screen easily and collaborate during your meetings."
  },
  {
    icon: MessageCircle,
    title: "Live Chat",
    description:
      "Send instant messages and communicate with meeting participants."
  },
  {
    icon: ShieldCheck,
    title: "Secure Meetings",
    description:
      "Keep your conversations protected with secure meeting access."
  }
]

function Features() {
  return (
    <section className="features-section" id="features">

      <div className="features-heading">
        <span className="section-label">OUR FEATURES</span>

        <h2>
          Everything you need for
          <span> better meetings.</span>
        </h2>

        <p>
          Powerful tools to make your online meetings
          simple, productive and meaningful.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => {
          const Icon = feature.icon

          return (
            <div className="feature-card" key={index}>

              <div className="feature-icon">
                <Icon size={28} />
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <div className="feature-arrow">
                <ArrowUpRight size={20} />
              </div>

            </div>
          )
        })}
      </div>

    </section>
  )
}

export default Features
