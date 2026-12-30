
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"

import "./App.css"

import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Features from "./components/Features"
import About from "./components/About"
import Footer from "./components/Footer"

import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import Login from "./pages/Login"
import CreateMeeting from "./pages/CreateMeeting"
import JoinMeeting from "./pages/JoinMeeting"
import ScheduleMeeting from "./pages/ScheduleMeeting"
import MeetingHistory from "./pages/MeetingHistory"
import Profile from "./pages/Profile"
import MeetingRoom from "./pages/MeetingRoom"

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Footer />
    </>
  )
}

function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn")

  return isLoggedIn ? children : <Navigate to="/login" />
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/join-meeting" element={<JoinMeeting />} />

        {/* Protected Pages */}
        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />

        <Route path="/create-meeting" element={
          <ProtectedRoute><CreateMeeting /></ProtectedRoute>
        } />

        <Route path="/schedule-meeting" element={
          <ProtectedRoute><ScheduleMeeting /></ProtectedRoute>
        } />

        <Route path="/meeting-history" element={
          <ProtectedRoute><MeetingHistory /></ProtectedRoute>
        } />

        <Route path="/profile" element={
          <ProtectedRoute><Profile /></ProtectedRoute>
        } />

        <Route path="/meeting-room" element={
          <ProtectedRoute><MeetingRoom /></ProtectedRoute>
        } />

      </Routes>
    </BrowserRouter>
  )
}

export default App
