
import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Garden from "./components/Garden";
import Journal from "./components/Journal";
import SelfCare from "./components/SelfCare";
import Auth from "./components/Auth";
import Admin from "./components/Admin";
import "./App.css";

function getSavedUser() {
  try {
    const token = localStorage.getItem("bloom-token");
    if (!token) return null;

    return JSON.parse(localStorage.getItem("bloom-user")) || null;
  } catch {
    return null;
  }
}

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [user, setUser] = useState(getSavedUser);

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    setCurrentPage("home");
  };

  const handleLogout = () => {
    localStorage.removeItem("bloom-token");
    localStorage.removeItem("bloom-user");
    setUser(null);
    setCurrentPage("home");
  };

  const navigate = (page) => {
    const privatePages = ["journal", "selfcare"];

    if (privatePages.includes(page) && !user) {
      setCurrentPage("login");
      return;
    }

    if (page === "admin" && user?.role !== "admin") {
      setCurrentPage("home");
      return;
    }

    setCurrentPage(page);
  };

  return (
    <div className="App">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        user={user}
        onLogout={handleLogout}
      />

      {currentPage === "login" && (
        <Auth
          mode="login"
          onNavigate={navigate}
          onSuccess={handleLogin}
        />
      )}

      {currentPage === "signup" && (
        <Auth
          mode="signup"
          onNavigate={navigate}
          onSuccess={handleLogin}
        />
      )}

      {currentPage === "home" && (
        <Home
          onNavigate={() => navigate("garden")}
          onJournalNavigate={() => navigate("journal")}
          onSelfCareNavigate={() => navigate("selfcare")}
        />
      )}

      {currentPage === "garden" && (
        <Garden
          onNavigate={() => navigate("home")}
          onJournalNavigate={() => navigate("journal")}
          onSelfCareNavigate={() => navigate("selfcare")}
        />
      )}

      {currentPage === "journal" && user && (
        <Journal
          onNavigate={() => navigate("home")}
          onGardenNavigate={() => navigate("garden")}
        />
      )}

      {currentPage === "selfcare" && user && (
        <SelfCare
          onNavigate={navigate}
          onGardenNavigate={() => navigate("garden")}
          onJournalNavigate={() => navigate("journal")}
        />
      )}

      {currentPage === "admin" && user?.role === "admin" && (
        <Admin />
      )}
    </div>
  );
}

export default App;
