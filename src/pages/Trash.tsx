import React, { useEffect, useState } from "react";
import Client from "../api/client";
import { Entry } from "../types";

const Trash: React.FC = () => {
  const [deletedNotes, setDeletedNotes] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrash = async () => {
      try {
        const res = await Client.get<Entry[]>("/notes/trash");
        setDeletedNotes(res.data);
      } finally {
        setLoading(false);
      }
    };
    fetchTrash();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Trash</h1>

      {deletedNotes.length === 0 ? (
        <p>No deleted notes.</p>
      ) : (
        <ul className="space-y-3">
          {deletedNotes.map((note) => (
            <li key={note.id} className="p-4 border rounded bg-gray-50">
              <h2 className="font-bold">{note.title}</h2>
              <p className="text-gray-600">{note.synopsis}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Trash;
