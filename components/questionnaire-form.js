"use client";

import { useState } from "react";

export default function QuestionnaireForm({ initialData }) {
  const [form, setForm] = useState({
    name: initialData?.name || "",
    familyCount: initialData?.familyCount || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isNaN(Number(form.familyCount))) {
      alert("Family count must be a number");
      return;
    }

    const res = await fetch("/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) alert("Profile saved");
    else alert("Error saving profile");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label>Name</label>
        <input
          className="border p-2 block w-full"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Family Count</label>
        <input
          className="border p-2 block w-full"
          name="familyCount"
          value={form.familyCount}
          onChange={handleChange}
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2">
        Save
      </button>
    </form>
  );
}
