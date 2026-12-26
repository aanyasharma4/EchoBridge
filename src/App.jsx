import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { AccessibilityProvider } from "./context/AccessibilityContext";

import Navbar from "./components/Navbar";
import VoiceNavigation from "./components/VoiceNavigation";

import Home from "./pages/Home";
import Communication from "./pages/Communication";
import Community from "./pages/Community";
import Courses from "./pages/Courses";
import Opportunity from "./pages/Opportunity";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <AccessibilityProvider>
      <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <VoiceNavigation />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/communication" element={<Communication />} />
          <Route path="/community" element={<Community />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/opportunity" element={<Opportunity />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>

        <footer className="footer">
          <div className="footer-brand">
            <h2>EchoBridge</h2>
            <p>Connect. Communicate. Grow.</p>
          </div>
          <p>© 2026 EchoBridge. Building a more inclusive world.</p>
        </footer>
      </BrowserRouter>
      </AuthProvider>
    </AccessibilityProvider>
  );
}

export default App;