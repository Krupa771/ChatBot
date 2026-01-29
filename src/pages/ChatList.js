import { Link } from "react-router-dom";

export default function ChatList() {
  return (
    <div className="page">
      <h2>Chats</h2>
      <Link to="/chat/1">Alex</Link>
    </div>
  );
}
