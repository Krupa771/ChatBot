import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

export default function ChatBox() {
  const { id } = useParams();
  const key = `chat_${id}`;
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [bgColor, setBgColor] = useState("#f3f4f6");

  useEffect(() => {
    const saved = localStorage.getItem(key);
    if (saved) setMessages(JSON.parse(saved));
  }, [key]);

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(messages));
  }, [messages, key]);

  const getReply = (msg) => {
    if (id !== "alexa") return ""; // Only Alexa replies
    const m = msg.toLowerCase();
    if (m.includes("hi")) return "Hi 😊 How are you?";
    if (m.includes("how")) return "I'm fine 😄 What about you?";
    if (m.includes("fine")) return "Nice to hear that 👍";
    if (m.includes("thank")) return "You're welcome 💙";
    return "Okay 🙂";
  };

  const send = () => {
    if (!text) return;

    setMessages([...messages, { from: "You", text }]);
    const temp = text;
    setText("");

    setTimeout(() => {
      const reply = getReply(temp);
      if (reply) {
        setMessages((prev) => [...prev, { from: "Alexa 🤖", text: reply }]);
      }
    }, 800);
  };

  return (
    <div className="page" style={{ background: bgColor }}>
      <h2 className="title">Chat with {id === "alexa" ? "Alexa 🤖" : id}</h2>

      <div className="color-picker">
        <label>Background Color: </label>
        <input
          type="color"
          value={bgColor}
          onChange={(e) => setBgColor(e.target.value)}
        />
      </div>

      <div className="chat-box">
        {messages.map((m, i) => (
          <div key={i} className={m.from === "You" ? "me msg" : "other msg"}>
            <b>{m.from}:</b> {m.text}
          </div>
        ))}
      </div>

      <div className="input-row">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type message..."
        />
        <button onClick={send}>Send</button>
      </div>

      <Navbar />
    </div>
  );
}
