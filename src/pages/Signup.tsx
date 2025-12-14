import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/context";

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    username: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await signup(form);
      navigate("/login");
    } catch (err: any) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Sign Up</h1>
      {error && <p className="text-red-500 mb-2">{error}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input name="firstName" placeholder="First Name" className="border px-3 py-2 rounded" required onChange={handleChange} />
        <input name="lastName" placeholder="Last Name" className="border px-3 py-2 rounded" required onChange={handleChange} />
        <input name="email" placeholder="Email" type="email" className="border px-3 py-2 rounded" required onChange={handleChange} />
        <input name="username" placeholder="Username" className="border px-3 py-2 rounded" required onChange={handleChange} />
        <input name="password" placeholder="Password" type="password" className="border px-3 py-2 rounded" required onChange={handleChange} />

        <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Sign Up</button>
      </form>

      <p className="mt-3">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-500">
          Login
        </Link>
      </p>
    </div>
  );
};

export default Signup;
