import React, { useState } from "react";
import Login from "./components/Login/Login";
import Dashboard from "./components/Dashboard/Dashboard"; // Corrected import path

function App() {
  const [user, setUser] = useState(null); // Track logged-in user

  const handleLogin = (username, password) => {
    // Simulate login logic
    if (username === "eteeap" && password === "password") {
      setUser(username); // Set the logged-in user
    } else {
      alert("Invalid credentials! Please try again.");
    }
  };

  const handleLogout = () => {
    setUser(null); // Clear the logged-in user
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      {user ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <Login onLogin={handleLogin} goSignup={() => alert("Signup not implemented yet!")} />
      )}
    </div>
  );
}

export default App;