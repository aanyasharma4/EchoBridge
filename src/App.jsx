import { AccessibilityProvider } from "./context/AccessibilityContext";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import VoiceNavigation from "./components/VoiceNavigation";

function App() {
return (
<AccessibilityProvider>
  <Navbar />

  <VoiceNavigation />

  <Home />

  <footer className="footer">

    <div className="footer-brand">
      <h2>EchoBridge</h2>
      <p>Connect. Communicate. Grow.</p>
    </div>

    <p>
      © 2026 EchoBridge. Building a more inclusive world.
    </p>

  </footer>

</AccessibilityProvider>
);
}

export default App;