import React from "react";
import { Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import LandingPage from "./pages/LandingPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const isLanding = location.pathname === "/" && !user; // landing when no user

  return (
    <div className={isLanding ? "noscroll" : "scrollable"}>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px 20px",
          position: "relative",
          zIndex: 10,
          background: isLanding ? "transparent" : "#f8fafc",
          borderBottom: isLanding ? "none" : "1px solid #e5e7eb",
        }}
      >
        <div
          style={{
            fontSize: "22px",
            fontWeight: "bold",
            color: "#3b82f6",
          }}
        >
          Sweet Shop Management
        </div>
        <div>
          {!user ? (
            <>
              <Link
                to="/login"
                style={{
                  marginRight: "10px",
                  padding: "6px 14px",
                  background: "#3b82f6",
                  color: "white",
                  borderRadius: "6px",
                  textDecoration: "none",
                  fontWeight: "500",
                }}
              >
                Login
              </Link>
              <Link
                to="/register"
                style={{
                  padding: "6px 14px",
                  background: "#3b82f6",
                  color: "white",
                  borderRadius: "6px",
                  textDecoration: "none",
                  fontWeight: "500",
                }}
              >
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={logout}
              style={{
                background: "#ef4444",
                border: "none",
                padding: "6px 14px",
                borderRadius: "6px",
                color: "white",
                cursor: "pointer",
                fontWeight: "500",
              }}
            >
              Logout
            </button>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={user ? <Dashboard /> : <LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}
