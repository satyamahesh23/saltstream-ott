import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import CreatorStudio from "./pages/CreatorStudio.jsx";
import Subscribe from "./pages/Subscribe.jsx";
import CreatorProfile from "./pages/CreatorProfile.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/subscribe" element={<Subscribe />} />
          <Route path="/studio" element={<CreatorStudio />} />
          <Route path="/creator/:creatorId" element={<CreatorProfile />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <p>SaltStream skeleton — subscription-gated creator content (demo, no backend).</p>
      </footer>
    </div>
  );
}
