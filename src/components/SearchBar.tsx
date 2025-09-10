"use client";
import React, { useEffect, useRef, useState } from "react";

export default function SearchBar({ onSearch }: { onSearch: (q: string) => void }) {
  const [text, setText] = useState("");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    // debounce 300ms
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      onSearch(text.trim());
    }, 300);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [text, onSearch]);

  return (
    <div className="flex items-center gap-2">
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Search..."
        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-slate-300"
      />
      <button
        onClick={() => { setText(""); onSearch(""); }}
        className="px-3 py-2 bg-slate-100 rounded-md"
        title="Clear"
      >
        Clear
      </button>
    </div>
  );
}
