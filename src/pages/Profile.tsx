import React, { useState } from "react";
import { useAuth } from "../context/context";
import Client from "../api/client";

const Profile: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [avatar, setAvatar] = useState(user?.avatar || "");
  const [message, setMessage] = useState("");

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await Client.patch<{ firstName: string; lastName: string; avatar: string }>(
        "/auth/update",
        { firstName, lastName, avatar }
      );

      updateUser(res.data);
      setMessage("Profile updated successfully!");
    } catch {
      setMessage("Failed to update profile.");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">My Profile</h1>

      {message && <p className="text-green-600 mb-4">{message}</p>}

      <form onSubmit={handleSave} className="flex flex-col gap-3">
        <input
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className="border px-3 py-2 rounded"
          placeholder="First Name"
          required
        />
        <input
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          className="border px-3 py-2 rounded"
          placeholder="Last Name"
          required
        />
        <input
          value={avatar}
          onChange={(e) => setAvatar(e.target.value)}
          className="border px-3 py-2 rounded"
          placeholder="Avatar URL"
        />

        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Save
        </button>
      </form>
    </div>
  );
};

export default Profile;
