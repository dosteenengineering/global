"use client";

import type { ReactNode } from "react";
import { RiDeleteBinLine } from "react-icons/ri";
import { FileText, Plus } from "lucide-react";

// Layout for the "column + files" sections (Technical Documents, BIM Files). Each column is one card
// and its files sit inside it, so it is clear which file belongs to which column.

export function ColumnCard({
  number,
  title,
  titleField,
  error,
  fileCount,
  onRemove,
  onAddFile,
  children,
}: {
  number: number;
  title?: string;
  titleField: ReactNode;
  error?: string;
  fileCount: number;
  onRemove: () => void;
  onAddFile: () => void;
  children: ReactNode;
}) {
  const name = title?.trim();
  return (
    <div className="rounded-lg border border-black/15 bg-gray-50 overflow-hidden">
      <div className="flex items-start gap-3 border-b border-black/10 bg-white px-4 py-3">
        <span className="mt-2 shrink-0 rounded bg-primary/10 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-primary">
          Column {number}
        </span>
        <div className="flex-1 min-w-0">
          {titleField}
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
        <span className="mt-2 shrink-0 text-sm text-gray-500">
          {fileCount} {fileCount === 1 ? "file" : "files"}
        </span>
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove column ${name || number}`}
          title="Remove this column and its files"
          className="mt-1 shrink-0 rounded p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
        >
          <RiDeleteBinLine className="text-lg" />
        </button>
      </div>

      <div className="p-4 pl-6">
        <div className="flex flex-col gap-3 border-l-2 border-primary/30 pl-4">
          {fileCount === 0 && <p className="text-sm text-gray-400">No files in this column yet.</p>}
          {children}
          <button
            type="button"
            onClick={onAddFile}
            className="flex w-fit items-center gap-1.5 rounded-md border border-dashed border-primary/50 bg-white px-3 py-2 text-sm font-medium text-primary hover:bg-primary/5 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add file to {name ? `"${name}"` : `column ${number}`}
          </button>
        </div>
      </div>
    </div>
  );
}

export function FileRow({ number, onRemove, children }: { number: number; onRemove: () => void; children: ReactNode }) {
  return (
    <div className="rounded-md border border-black/10 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-black/5 px-3 py-1.5">
        <span className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-gray-500">
          <FileText className="h-3.5 w-3.5" />
          File {number}
        </span>
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove file ${number}`}
          title="Remove this file"
          className="rounded p-1 text-red-600 hover:bg-red-50 cursor-pointer"
        >
          <RiDeleteBinLine />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3 p-3">{children}</div>
    </div>
  );
}
