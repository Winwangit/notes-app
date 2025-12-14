import React, { useEffect, useState } from "react";
import Client from "../api/client";
import { Link } from "react-router-dom";
import { Entry } from "../types";

const Dashboard: React.FC = () => {
  const [notes, setNotes] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotes = async () => {
    try {
      const res = await Client.get<Entry[]>("/notes");
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteNote = async (id: number) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await Client.delete(`/notes/${id}`);
      setNotes(notes.filter((n) => n.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-6">My Notes</h1>
      {notes.length === 0 ? (
        <p className="text-gray-600">No notes yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note) => (
            <div key={note.id} className="border rounded p-4 shadow hover:shadow-md transition">
              <h2 className="text-xl font-semibold mb-2">{note.title}</h2>
              <p className="text-gray-700 mb-3">{note.synopsis}</p>
              <div className="flex justify-between items-center">
                <Link to={`/note/${note.id}`} className="text-blue-500 hover:underline">Read More</Link>
                <div className="flex gap-2">
                  <Link to={`/note/edit/${note.id}`} className="text-yellow-500 hover:underline">Edit</Link>
                  <button onClick={() => deleteNote(note.id)} className="text-red-500 hover:underline">Delete</button>
                </div>
              </div>
              <p className="text-gray-400 text-sm mt-2">Last updated: {new Date(note.lastUpdated).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
