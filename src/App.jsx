import Navbar from "./components/Navbar";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <Navbar />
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
    </>
  );
}

export default App;