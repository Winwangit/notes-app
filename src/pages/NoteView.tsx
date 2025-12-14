import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Client from "../api/client";
import { Entry } from "../types";

const NoteView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [note, setNote] = useState<Entry | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await Client.get<Entry>(`/notes/${id}`);
        setNote(res.data);
      } catch {
        setNote(null);
      } finally {
        setLoading(false);
      }
    };
    fetchNote();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!note) return <p>Note not found.</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-6 rounded shadow">
      <h1 className="text-3xl font-bold mb-2">{note.title}</h1>
      <p className="text-gray-600 mb-4">{note.synopsis}</p>
      <p className="whitespace-pre-line mb-6">{note.content}</p>

      <div className="flex gap-4">
        <Link
          to={`/note/edit/${note.id}`}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Edit
        </Link>

        <Link
          to="/dashboard"
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Back
        </Link>
      </div>
    </div>
  );
};

export default NoteView;
