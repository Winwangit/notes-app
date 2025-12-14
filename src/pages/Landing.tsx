import React from "react";
import { Link } from "react-router-dom";

const Landing: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to Notely</h1>
      <p className="text-gray-700 mb-6">
        Manage your personal notes and ideas effortlessly. Create, edit, and organize your thoughts in one place.
      </p>
      <div className="flex gap-4">
        <Link to="/login" className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600">
          Login
        </Link>
        <Link to="/signup" className="px-6 py-3 bg-green-500 text-white rounded hover:bg-green-600">
          Sign Up
        </Link>
      </div>
    </div>
  );
};

export default Landing;
