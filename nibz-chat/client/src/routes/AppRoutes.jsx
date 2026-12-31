
import { useEffect } from "react";

import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Chat from "../pages/Chat";

import ProtectedRoute from "../components/common/ProtectedRoute";

import { fetchMe } from "../features/auth/authSlice";

export default function AppRoutes() {
  const dispatch = useDispatch();

  const { initialized, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    dispatch(fetchMe());
  }, [dispatch]);

  if (!initialized) {
    return <div>Loading NIBZ Chat...</div>;
  }

  return (
    <Routes>

      <Route
        path="/"
        element={
          <Navigate
            to={isAuthenticated ? "/chat" : "/login"}
            replace
          />
        }
      />

      <Route
        path="/login"
        element={
          isAuthenticated
            ? <Navigate to="/chat" replace />
            : <Login />
        }
      />

      <Route
        path="/register"
        element={
          isAuthenticated
            ? <Navigate to="/chat" replace />
            : <Register />
        }
      />

      <Route element={<ProtectedRoute />}>

        <Route path="/chat" element={<Chat />} />

      </Route>

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}
