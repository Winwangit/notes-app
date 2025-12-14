import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Client from "../api/client";
import { Entry } from "../types";

const EditEntry: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [note, setNote] = useState<Entry | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await Client.get<Entry>(`/notes/${id}`);
        setNote(res.data);
      } catch (err) {
        setNote(null);
      } finally {
        setLoading(false);
      }
    };
    fetchNote();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!note) return;
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!note) return;
    try {
      await Client.patch<Entry>(`/notes/${id}`, {
        title: note.title,
        synopsis: note.synopsis,
        content: note.content,
      });
      navigate(`/note/${id}`);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!note) return <p>Note not found.</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Edit Note</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input name="title" value={note.title} onChange={handleChange} className="border px-3 py-2 rounded" required />
        <input name="synopsis" value={note.synopsis} onChange={handleChange} className="border px-3 py-2 rounded" required />
        <textarea name="content" value={note.content} onChange={handleChange} className="border px-3 py-2 rounded h-40" required />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditEntry;
