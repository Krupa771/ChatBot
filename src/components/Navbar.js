import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="navbar">
      <Link className={isActive("/home") ? "active" : ""} to="/home">
        🏠 Home
      </Link>
      <Link className={isActive("/chat/alexa") ? "active" : ""} to="/chat/alexa">
        💬 Chat
      </Link>
      <Link className={isActive("/profile") ? "active" : ""} to="/profile">
        👤 Profile
      </Link>
    </div>
  );
}
