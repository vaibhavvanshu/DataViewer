"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import type { DataItem, ApiResponse } from "@/types";
import SearchBar from "./SearchBar";
import FilterBar from "./FilterBar";
import SortMenu from "./SortMenu";
import Pagination from "./Pagination";
import CardItem from "./CardItem";
import RowItem from "./RowItem";

type ViewMode = "card" | "row";

export default function DataList() {
  const [items, setItems] = useState<DataItem[]>([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [sortBy, setSortBy] = useState<string>("patient_id");
  const [order, setOrder] = useState<"asc" | "desc">("asc");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<ViewMode>("card");

  const abortRef = useRef<AbortController | null>(null);

  // Build filters param as key:val1,val2;key2:val3
  const filtersParam = useMemo(() => {
    return Object.entries(filters)
      .filter(([, vals]) => vals.length > 0)
      .map(([k, vals]) => `${k}:${vals.join(",")}`)
      .join(";");
  }, [filters]);

  // Compute unique medical issues from current items
  const availableIssues = useMemo(() => {
    const s = new Set<string>();
    items.forEach(i => i.medical_issue && s.add(i.medical_issue));
    return Array.from(s);
  }, [items]);

  // Define age groups
  const availableAges = ["0-20", "21-40", "41-60", "61+"];

  useEffect(() => {
    const ac = new AbortController();
    abortRef.current?.abort();
    abortRef.current = ac;
    setLoading(true);
    setError(null);

    const q = new URLSearchParams();
    q.set("page", String(page));
    q.set("limit", String(limit));
    if (search) q.set("search", search);
    if (filtersParam) q.set("filters", filtersParam);
    if (sortBy) q.set("sortBy", sortBy);
    if (order) q.set("order", order);

    fetch(`/api/data?${q.toString()}`, { signal: ac.signal })
      .then(async res => {
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body?.message || "Failed to fetch");
        }
        return res.json() as Promise<ApiResponse>;
      })
      .then(data => {
        setItems(data.data);
        setTotal(data.total);
      })
      .catch(err => {
        if (err.name === "AbortError") return;
        console.error(err);
        setError(err.message || "Unknown error");
      })
      .finally(() => setLoading(false));

    return () => ac.abort();
  }, [page, limit, search, filtersParam, sortBy, order]);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <section className="bg-white rounded-lg shadow p-4">
      {/* Top bar: View toggle + Search + Sort */}
      <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-4">
        <div className="flex gap-3 items-center">
          <button
            onClick={() => setView("card")}
            className={`px-3 py-1 rounded ${view === "card" ? "bg-slate-900 text-white" : "bg-slate-100"}`}
          >
            Card
          </button>
          <button
            onClick={() => setView("row")}
            className={`px-3 py-1 rounded ${view === "row" ? "bg-slate-900 text-white" : "bg-slate-100"}`}
          >
            Row
          </button>
        </div>

        <div className="flex-1 flex gap-3">
          <SearchBar onSearch={val => { setPage(1); setSearch(val); }} />
          <SortMenu
            sortBy={sortBy}
            order={order}
            onChange={(s, o) => { setPage(1); setSortBy(s); setOrder(o); }}
          />
        </div>
      </div>

      {/* Filters */}
      <div className="mb-4">
        <FilterBar
          issues={availableIssues}
          ages={availableAges}
          selected={filters}
          onChange={(next) => { setPage(1); setFilters(next); }}
        />
      </div>

      {/* Content */}
      <div>
        {loading && (
          <div className="py-8">
            <div className="animate-pulse space-y-3">
              <div className="h-5 w-1/3 bg-slate-200 rounded" />
              <div className="h-6 bg-slate-200 rounded" />
              <div className="h-40 bg-slate-200 rounded" />
            </div>
          </div>
        )}

        {error && (
          <div className="p-4 bg-rose-50 text-rose-700 rounded">
            Error: {error}
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <div className="p-8 text-center text-slate-500">
            No results. Try different search/filter criteria.
          </div>
        )}

        {!loading && !error && items.length > 0 && (
          <>
            {view === "card" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map(i => <CardItem key={i.patient_id} item={i} />)}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-sm font-medium">ID</th>
                      <th className="px-4 py-2 text-left text-sm font-medium">Name</th>
                      <th className="px-4 py-2 text-left text-sm font-medium">Age</th>
                      <th className="px-4 py-2 text-left text-sm font-medium">Medical Issue</th>
                      <th className="px-4 py-2 text-left text-sm font-medium">Contact</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-100">
                    {items.map(i => <RowItem key={i.patient_id} item={i} />)}
                  </tbody>
                </table>
              </div>
            )}

            <div className="mt-4">
              <Pagination
                page={page}
                totalPages={totalPages}
                onChange={(p) => setPage(p)}
              />
              <div className="mt-2 text-sm text-slate-500">
                Showing page {page} of {totalPages} — {total} total results.
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
