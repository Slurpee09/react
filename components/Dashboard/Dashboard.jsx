import React from "react";

function Dashboard({ user, onLogout }) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Welcome, {user}!
        </h2>
        <p className="text-center text-gray-600 mb-6">
          You are now logged into the ETEEAP Dashboard.
        </p>
        <button
          onClick={onLogout}
          className="w-full bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition duration-300"
        >
          Log Out
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
