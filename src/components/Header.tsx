import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/context"; 
import Avatar from "./avatar";

const Header: React.FC = () => {
  const { user, logout } = useAuth(); 
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-gray-800">
        Notely
      </Link>

      {user ? (
        <nav className="flex items-center gap-4">
          <Link to="/dashboard" className="hover:text-blue-600">My Notes</Link>
          <Link to="/note/new" className="hover:text-blue-600">New Entry</Link>
          <Link to="/profile" className="hover:text-blue-600">Profile</Link>
          <Link to="/trash" className="hover:text-blue-600">Trash</Link>
          <span className="ml-4">{user.firstName}, welcome!</span>
          <Avatar avatar={user.avatar} name={`${user.firstName} ${user.lastName}`} />
          <button
            onClick={handleLogout}
            className="ml-2 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
          >
            Logout
          </button>
        </nav>
      ) : (
        <nav className="flex items-center gap-4">
          <Link to="/login" className="hover:text-blue-600">Login</Link>
          <Link to="/signup" className="hover:text-blue-600">Sign Up</Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
