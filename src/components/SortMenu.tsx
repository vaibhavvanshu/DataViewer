"use client";
import React from "react";

export default function SortMenu({
  sortBy,
  order,
  onChange
}: {
  sortBy: string;
  order: "asc" | "desc";
  onChange: (s: string, o: "asc" | "desc") => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <select
        value={sortBy}
        onChange={e => onChange(e.target.value, order)}
        className="px-2 py-2 border rounded-md"
      >
        <option value="patient_id">ID</option>
        <option value="patient_name">Name</option>
        <option value="age">Age</option>
        <option value="medical_issue">Medical Issue</option>

      </select>

      <button
        onClick={() => onChange(sortBy, order === "asc" ? "desc" : "asc")}
        className="px-3 py-2 border rounded-md"
      >
        {order === "asc" ? "Asc" : "Desc"}
      </button>
    </div>
  );
}
