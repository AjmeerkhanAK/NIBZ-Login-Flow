
import { useDispatch, useSelector } from "react-redux";

import { useNavigate } from "react-router-dom";

import { logoutUser } from "../features/auth/authSlice";

export default function Chat() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector(
    (state) => state.auth
  );

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();

      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>

      <h1>Welcome to NIBZ Chat</h1>

      <h2>Hello, {user?.name}</h2>

      <p>Email: {user?.email}</p>

      <button onClick={handleLogout}>
        Logout
      </button>

    </div>
  );
}
