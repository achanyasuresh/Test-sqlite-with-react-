import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import UserPage from "./pages/userPage"
import GamePage from "./pages/gamePage";

function App() {
  return (
    <Router>
      <nav style={{ marginBottom: "1rem" }}>
        <Link to="/users" style={{ marginRight: "1rem" }}>Users</Link>
        <Link to="/games">Games</Link>
      </nav>

      <Routes>
        <Route path="/users" element={<UserPage />} />
        <Route path="/games" element={<GamePage />} />
        <Route path="/" element={<h1>Welcome! Select a page.</h1>} />
      </Routes>
    </Router>
  );
}

export default App;
