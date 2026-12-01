"use client";

import { useEffect, useState } from "react";
import { RiDeleteBinLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";

// "Send me the spec pack" requests from the Flood Barrier Selector (Resources page).
type SpecPackEntry = {
  _id: string;
  name: string;
  companyName: string;
  email: string;
  recommended?: string;
  alsoConsider?: string;
  answers?: { question: string; answer: string }[];
  source?: string;
  createdAt: string;
};

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

const Field = ({ label, value }: { label: string; value?: string }) => (
  <div className="flex flex-col gap-0.5">
    <span className="text-[11px] uppercase tracking-wider text-gray-400">{label}</span>
    <span className="text-gray-800 font-medium break-words">{value || "—"}</span>
  </div>
);

const SpecPackSubmissionsPage = () => {
  const [entries, setEntries] = useState<SpecPackEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [viewEntry, setViewEntry] = useState<SpecPackEntry | null>(null);

  useEffect(() => {
    let live = true;
    fetch("/api/admin/spec-pack")
      .then(async (res) => {
        const json = await res.json();
        if (!live) return;
        if (res.ok) setEntries(json.data);
        else setError(json.message || "Could not load submissions.");
      })
      .catch(() => live && setError("Could not load submissions."))
      .finally(() => live && setLoading(false));
    return () => {
      live = false;
    };
  }, []);

  const remove = async (ids: string[]) => {
    try {
      const res = await fetch("/api/admin/spec-pack", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids }),
      });
      if (!res.ok) throw new Error();
      setEntries((prev) => prev.filter((e) => !ids.includes(e._id)));
      setSelected((prev) => prev.filter((id) => !ids.includes(id)));
    } catch {
      alert("Could not delete. Please try again.");
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this entry?")) remove([id]);
  };

  const handleBulkDelete = () => {
    if (selected.length && confirm(`Delete ${selected.length} selected entries?`)) remove(selected);
  };

  const toggleOne = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));

  const allSelected = entries.length > 0 && selected.length === entries.length;
  const someSelected = selected.length > 0 && !allSelected;
  const toggleAll = () => setSelected(allSelected ? [] : entries.map((e) => e._id));

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Spec Pack Submissions</h1>
        <span className="text-sm text-gray-500">{entries.length} total</span>
      </div>

      {selected.length > 0 && (
        <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-md px-4 py-2">
          <span className="text-sm text-red-600">{selected.length} selected</span>
          <Button
            type="button"
            onClick={handleBulkDelete}
            className="ml-auto text-white bg-red-500 hover:bg-red-600 text-xs px-3 py-1 h-auto"
          >
            Delete Selected
          </Button>
        </div>
      )}

      {loading ? (
        <p className="text-sm text-gray-400">Loading...</p>
      ) : error ? (
        <p className="text-sm text-red-500">{error}</p>
      ) : entries.length === 0 ? (
        <p className="text-sm text-gray-400">No spec pack requests yet.</p>
      ) : (
        <div className="rounded-md border border-black/10 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="px-4 py-3">
                  <input
                    type="checkbox"
                    aria-label="Select all"
                    checked={allSelected}
                    ref={(el) => {
                      if (el) el.indeterminate = someSelected;
                    }}
                    onChange={toggleAll}
                    className="cursor-pointer"
                  />
                </th>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Company</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Recommended</th>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, index) => (
                <tr
                  key={entry._id}
                  className={`border-t border-black/10 ${
                    selected.includes(entry._id) ? "bg-red-50" : index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      aria-label={`Select ${entry.name}`}
                      checked={selected.includes(entry._id)}
                      onChange={() => toggleOne(entry._id)}
                      className="cursor-pointer"
                    />
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">{entry.name}</td>
                  <td className="px-4 py-3">{entry.companyName}</td>
                  <td className="px-4 py-3">{entry.email}</td>
                  <td className="px-4 py-3">{entry.recommended || "—"}</td>
                  <td className="px-4 py-3 text-gray-400 whitespace-nowrap">{formatDate(entry.createdAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-5">
                      <button
                        type="button"
                        onClick={() => setViewEntry(entry)}
                        className="text-blue-500 hover:text-blue-700 transition-colors cursor-pointer"
                        title="View"
                        aria-label={`View ${entry.name}`}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(entry._id)}
                        className="text-red-500 hover:text-red-700 cursor-pointer"
                        title="Delete"
                        aria-label={`Delete ${entry.name}`}
                      >
                        <RiDeleteBinLine className="text-base" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {viewEntry && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setViewEntry(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Spec pack request"
            className="bg-white w-full sm:max-w-xl sm:mx-4 sm:rounded-xl rounded-t-2xl shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-b">
              <div>
                <h2 className="font-semibold text-base text-gray-800">Spec Pack Request</h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  {formatDate(viewEntry.createdAt)} · {viewEntry.source || "Flood Barrier Selector"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewEntry(null)}
                aria-label="Close"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 transition-colors cursor-pointer"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="px-6 py-5 flex flex-col gap-5 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Name" value={viewEntry.name} />
                <Field label="Company" value={viewEntry.companyName} />
                <Field label="Email" value={viewEntry.email} />
              </div>

              <hr className="border-gray-100" />

              <div className="grid grid-cols-2 gap-3">
                <Field label="Recommended" value={viewEntry.recommended} />
                <Field label="Also consider" value={viewEntry.alsoConsider} />
              </div>

              <div className="bg-gray-50 rounded-lg px-4 py-3">
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-2 font-medium">Selector answers</p>
                {viewEntry.answers?.length ? (
                  <dl className="grid gap-2 text-sm">
                    {viewEntry.answers.map((a) => (
                      <div key={a.question} className="grid grid-cols-[110px_1fr] gap-3">
                        <dt className="text-gray-400">{a.question}</dt>
                        <dd className="text-gray-700">{a.answer || "—"}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <p className="text-sm text-gray-700">—</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SpecPackSubmissionsPage;
