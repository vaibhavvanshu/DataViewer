import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import type { DataItem } from "@/types";

function safeGet(obj: any, key: string) {
  return obj?.[key];
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const page = Math.max(1, Number(searchParams.get("page") || "1"));
    const limit = Math.max(1, Math.min(200, Number(searchParams.get("limit") || "20")));
    const search = (searchParams.get("search") || "").toLowerCase();
    const sortBy = searchParams.get("sortBy") || "id";
    const order = (searchParams.get("order") || "asc").toLowerCase();
    const filtersRaw = searchParams.get("filters") || ""; // format: key1:val1,val2;key2:val3

    const filePath = path.join(process.cwd(), "src", "data", "data.json");
    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ message: "data.json not found" }, { status: 500 });
    }
    const raw = fs.readFileSync(filePath, "utf-8");
    const items: DataItem[] = JSON.parse(raw);

    // Parse filters into object
    const filters: Record<string, string[]> = {};
    if (filtersRaw) {
      filtersRaw.split(";").forEach(pair => {
        const [k, vals] = pair.split(":");
        if (k && vals) filters[k] = vals.split(",");
      });
    }

    // Filter by search (search across name, category, status and all string fields)
    let filtered = items.filter(item => {
      // search
      if (search) {
        const matches = Object.values(item).some(v => {
          if (v == null) return false;
          return String(v).toLowerCase().includes(search);
        });
        if (!matches) return false;
      }
      // filters
      for (const [k, vals] of Object.entries(filters)) {
        const value = String(safeGet(item, k) ?? "").toLowerCase();
        if (!vals.map(v => v.toLowerCase()).includes(value)) {
          return false;
        }
      }
      return true;
    });

    // Sorting (robust to missing fields)
    filtered.sort((a: DataItem, b: DataItem) => {
      const A = safeGet(a, sortBy);
      const B = safeGet(b, sortBy);

      // numeric compare if both are numbers
      const numA = typeof A === "number" ? A : Number(A);
      const numB = typeof B === "number" ? B : Number(B);
      if (!Number.isNaN(numA) && !Number.isNaN(numB)) {
        return order === "asc" ? numA - numB : numB - numA;
      }

      // date compare if values look like ISO dates
      const dateA = Date.parse(String(A || ""));
      const dateB = Date.parse(String(B || ""));
      if (!Number.isNaN(dateA) && !Number.isNaN(dateB)) {
        return order === "asc" ? dateA - dateB : dateB - dateA;
      }

      // fallback string compare
      const Sa = String(A ?? "").toLowerCase();
      const Sb = String(B ?? "").toLowerCase();
      if (Sa < Sb) return order === "asc" ? -1 : 1;
      if (Sa > Sb) return order === "asc" ? 1 : -1;
      return 0;
    });

    const total = filtered.length;
    const start = (page - 1) * limit;
    const paginated = filtered.slice(start, start + limit);

    return NextResponse.json({
      data: paginated,
      total,
      page,
      limit
    });
  } catch (err: any) {
    console.error("API error", err);
    return NextResponse.json({ message: "Server error", error: String(err) }, { status: 500 });
  }
}
