import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../features/data/dataSlice";
import { v4 as uuidv4 } from "uuid";

const About = () => {
  const [name, setName] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    dispatch(addItem({ id: uuidv4(), name }));
    setName("");
  };

  return (
    <div className="max-w-lg mx-auto bg-white shadow p-6 rounded-md">
      <h1 className="text-xl font-bold mb-4">Add New User</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border px-4 py-2 w-full rounded focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Create
        </button>
      </form>
    </div>
  );
};

export default About;
