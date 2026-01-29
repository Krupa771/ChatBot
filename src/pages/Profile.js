import Navbar from "../components/Navbar";

export default function Profile() {
  const user = "You";

  return (
    <div className="page profile-page">
      <h2 className="title">👤 Profile</h2>
      <div className="profile-card">
        <div className="avatar" style={{ fontSize: "50px" }}>{user[0]}</div>
        <h3>{user}</h3>
        <p>Email: user@example.com</p>
        <p>Status: Online</p>
      </div>

      <Navbar />
    </div>
  );
}
