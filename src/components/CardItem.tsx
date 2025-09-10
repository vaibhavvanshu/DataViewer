"use client";
import React from "react";
import type { DataItem } from "@/types";

export default function CardItem({ item }: { item: DataItem }) {
  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition">
      {/* Patient photo */}
      <img
      src={item.photo_url ? `/api/image?url=${encodeURIComponent(item.photo_url)}` : "/placeholder.png"}
      alt={item.patient_name}
      className="w-full h-40 object-cover rounded-md mb-3"
      onError={(e) => {
        (e.target as HTMLImageElement).src = "/placeholder.png";
        }}
      />


      {/* Patient info */}
      <h3 className="font-semibold text-lg">{item.patient_name}</h3>
      <p className="text-sm text-slate-600">Age: {item.age}</p>
      <p className="text-sm text-slate-600">
        Medical Issue: <span className="font-medium">{item.medical_issue}</span>
      </p>

      {/* Contact info */}
      {item.contact?.[0] && (
        <div className="mt-2 text-sm text-slate-500">
          📍 {item.contact[0].address ?? "—"} <br />
          📞 {item.contact[0].number ?? "—"} <br />
          ✉️ {item.contact[0].email ?? "—"}
        </div>
      )}
    </div>
  );
}
