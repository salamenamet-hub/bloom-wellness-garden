
import React, { useState } from "react";
import { signup, login } from "../services/api";

function Auth({ mode, onNavigate, onSuccess }) {
  const [isLogin, setIsLogin] = useState(mode === "login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      if (isLogin) {
        const result = await login({ email, password });
        onSuccess(result.user);
      } else {
        await signup({ name, email, password });
        setMessage("Your account has been submitted! Please wait for admin approval before logging in. 🌸");
        setIsLogin(true);
        setName("");
        setPassword("");
      }
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "13px",
    margin: "8px 0 16px",
    border: "1px solid #e5d8df",
    borderRadius: "10px",
    fontSize: "15px",
    boxSizing: "border-box"
  };

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    background: "#a66b85",
    color: "white",
    border: "none",
    borderRadius: "25px",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "10px"
  };

  return (
    <div style={{
      minHeight: "75vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "30px 15px",
      background: "#fffafc"
    }}>
      <div style={{
        width: "100%",
        maxWidth: "420px",
        background: "white",
        padding: "35px",
        borderRadius: "20px",
        boxShadow: "0 5px 25px rgba(100, 60, 80, 0.10)",
        boxSizing: "border-box"
      }}>
        <div style={{ textAlign: "center", marginBottom: "25px" }}>
          <div style={{ fontSize: "42px" }}>🌷</div>
          <h1 style={{ color: "#81566d", marginBottom: "8px" }}>
            {isLogin ? "Welcome Back!" : "Join Bloom"}
          </h1>
          <p style={{ color: "#888" }}>
            {isLogin
              ? "Your little wellness garden is waiting."
              : "Create your account and let yourself bloom."}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <label>Full Name</label>
              <input
                style={inputStyle}
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </>
          )}

          <label>Email Address</label>
          <input
            style={inputStyle}
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            style={inputStyle}
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength="8"
            required
          />

          {message && (
            <p style={{ color: "#a05d78", fontSize: "14px" }}>
              {message}
            </p>
          )}

          <button style={buttonStyle} type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : isLogin
                ? "Log In 🌸"
                : "Create Account 🌷"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "22px", color: "#777" }}>
          {isLogin ? "New to Bloom? " : "Already have an account? "}
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage("");
            }}
            style={{
              border: "none",
              background: "none",
              color: "#a66b85",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            {isLogin ? "Sign Up" : "Log In"}
          </button>
        </p>

        <p style={{ textAlign: "center" }}>
          <button
            type="button"
            onClick={() => onNavigate("home")}
            style={{
              border: "none",
              background: "none",
              color: "#999",
              cursor: "pointer"
            }}
          >
            ← Back to Bloom
          </button>
        </p>
      </div>
    </div>
  );
}

export default Auth;
