import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  const startApp = () => {
    navigate("/home"); // Go to Home page
  };

  return (
    <div className="landing-page">
      <div className="landing-card">
        <div className="app-icon">💬</div>
        <h1>Mini Chat App</h1>
        <p>Start chatting in real-time with Alexa!</p>
        <button onClick={startApp}>Start</button>
      </div>
    </div>
  );
}
