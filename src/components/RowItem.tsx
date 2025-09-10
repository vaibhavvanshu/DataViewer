"use client";
import React from "react";
import type { DataItem } from "@/types";

export default function RowItem({ item }: { item: DataItem }) {
  return (
    <tr>
      <td className="px-4 py-2 text-sm">{item.patient_id}</td>
      <td className="px-4 py-2 text-sm flex items-center gap-2">
        <img
        src={item.photo_url ? `/api/image?url=${encodeURIComponent(item.photo_url)}` : "/placeholder.png"}
        alt={item.patient_name}
        className="w-8 h-8 rounded-full object-cover"
        onError={(e) => {
          (e.target as HTMLImageElement).src = "/placeholder.png";
        }}
        />

        {item.patient_name}
      </td>
      <td className="px-4 py-2 text-sm">{item.age}</td>
      <td className="px-4 py-2 text-sm">{item.medical_issue}</td>
      <td className="px-4 py-2 text-sm">{item.contact?.[0]?.number ?? "—"}</td>
    </tr>
  );
}
