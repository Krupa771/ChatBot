import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
export default function Home() {
  const user = "You";
const chats = [
    { id: "alexa", name: "Alexa 🤖", lastMsg: "Hi! How are you?" },
    { id: "alex", name: "Alex 🧑", lastMsg: "Let's meet today" },
    { id: "emma", name: "Emma 👩", lastMsg: "Call me when free" },
  ];
return (
    <div className="page">
      <h2 className="title">Welcome, {user} 👋</h2>
      <h3>💬 Conversations</h3>
<div className="chat-list">
        {chats.map((c) => (
          <Link key={c.id} to={`/chat/${c.id}`} className="chat-item">
            <div className="avatar">{c.name[0]}</div>
            <div>
              <h4>{c.name}</h4>
              <p>{c.lastMsg}</p>
            </div>
          </Link>
        ))}
      </div>
<Navbar />
    </div>
  );
}
