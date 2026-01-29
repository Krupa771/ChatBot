import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function Login() {
  const { setUser } = useUser();
  const navigate = useNavigate();

  const handleLogin = () => {
    setUser({
      name: "Krupa",
      avatar: "https://i.pravatar.cc/150?img=5"
    });
    navigate("/home");
  };

  return (
    <div className="center">
      <h1>Login</h1>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
