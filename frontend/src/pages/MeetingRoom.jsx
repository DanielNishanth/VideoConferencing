
import { useState, useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  MonitorUp,
  MessageSquare,
  PhoneOff,
  Send
} from "lucide-react"

function MeetingRoom() {
  const [videoStream, setVideoStream] = useState(null)
  const [audioStream, setAudioStream] = useState(null)
  const [screenStream, setScreenStream] = useState(null)

  const [chatOpen, setChatOpen] = useState(false)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([])
  const [cameraError, setCameraError] = useState("")

  const videoRef = useRef(null)
  const screenRef = useRef(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.srcObject = videoStream
    }
  }, [videoStream])

  useEffect(() => {
    if (screenRef.current) {
      screenRef.current.srcObject = screenStream
    }
  }, [screenStream])

  useEffect(() => {
    return () => {
      videoStream?.getTracks().forEach(track => track.stop())
      audioStream?.getTracks().forEach(track => track.stop())
      screenStream?.getTracks().forEach(track => track.stop())
    }
  }, [videoStream, audioStream, screenStream])

  const toggleCamera = async () => {
    if (videoStream) {
      videoStream.getTracks().forEach(track => track.stop())
      setVideoStream(null)
      return
    }

    try {
      setCameraError("")
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false
      })
      setVideoStream(stream)
    } catch {
      setCameraError("Camera access denied or unavailable.")
    }
  }

  const toggleMic = async () => {
    if (audioStream) {
      audioStream.getTracks().forEach(track => track.stop())
      setAudioStream(null)
      return
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: false
      })
      setAudioStream(stream)
    } catch {
      setCameraError("Microphone access denied or unavailable.")
    }
  }

  const toggleScreenShare = async () => {
    if (screenStream) {
      screenStream.getTracks().forEach(track => track.stop())
      setScreenStream(null)
      return
    }

    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true
      })

      stream.getVideoTracks()[0].onended = () => {
        setScreenStream(null)
      }

      setScreenStream(stream)
    } catch {
      setCameraError("Screen sharing was cancelled or unavailable.")
    }
  }

  const sendMessage = (e) => {
    e.preventDefault()

    if (!message.trim()) return

    setMessages(prev => [...prev, message.trim()])
    setMessage("")
  }

  return (
    <div className="meeting-room">

      <div className="meeting-header">
        <h2>ConnectMeet Room</h2>
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>

      <div className="meeting-content">

        <div className="video-area">

          {screenStream ? (
            <video
              ref={screenRef}
              autoPlay
              playsInline
              className="live-video"
            />
          ) : videoStream ? (
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="live-video"
            />
          ) : (
            <div className="video-placeholder">
              <Video size={50} />
              <p>Camera is turned off</p>
            </div>
          )}

          {cameraError && (
            <p className="camera-error">{cameraError}</p>
          )}

          <div className="meeting-controls">

            <button onClick={toggleCamera}>
              {videoStream ? <VideoOff /> : <Video />}
              {videoStream ? "Turn Camera Off" : "Turn Camera On"}
            </button>

            <button onClick={toggleMic}>
              {audioStream ? <MicOff /> : <Mic />}
              {audioStream ? "Mute Mic" : "Unmute Mic"}
            </button>

            <button onClick={toggleScreenShare}>
              <MonitorUp />
              {screenStream ? "Stop Sharing" : "Share Screen"}
            </button>

            <button onClick={() => setChatOpen(!chatOpen)}>
              <MessageSquare />
              Chat
            </button>

            <Link to="/dashboard" className="leave-meeting">
              <PhoneOff />
              Leave
            </Link>

          </div>
        </div>

        {chatOpen && (
          <div className="meeting-chat">
            <h3>Meeting Chat</h3>

            <div className="chat-messages">
              {messages.map((msg, index) => (
                <p className="chat-message" key={index}>
                  {msg}
                </p>
              ))}
            </div>

            <form className="chat-form" onSubmit={sendMessage}>
              <input
                type="text"
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <button type="submit">
                <Send size={18} />
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  )
}

export default MeetingRoom
