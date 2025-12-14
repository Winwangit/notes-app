import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Client from "../api/client";

const NoteForm: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", synopsis: "", content: "" });
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await Client.post("/notes", form);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create note");
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow mt-10">
      <h1 className="text-2xl font-bold mb-4">New Note</h1>
      {error && <p className="text-red-500 mb-2">{error}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} className="border px-3 py-2 rounded" required />
        <input name="synopsis" placeholder="Synopsis" value={form.synopsis} onChange={handleChange} className="border px-3 py-2 rounded" required />
        <textarea name="content" placeholder="Content" value={form.content} onChange={handleChange} className="border px-3 py-2 rounded h-40" required />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Save</button>
      </form>
    </div>
  );
};

export default NoteForm;
