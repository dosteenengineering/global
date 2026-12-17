"use client";

import { useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { toast } from "sonner";
import { describeImageUrl, renamedSlug } from "@/lib/fileNames";
import { cn } from "@/lib/utils";
import { Label } from "./label";

// ── Renames wait until the page is saved ──
// A name typed into a File name field is only applied when its form is submitted: a capture-phase
// "submit" listener (it runs before the page's own Submit handler) renames the images first, puts
// their new addresses into the form, then submits again. If a rename fails, nothing is saved.
// Fields outside a form (the Awards dialogs) are applied by their Save button via applyImageRenames.

type RenameJob = {
  element: HTMLElement | null;
  /** Renames the image and stores its new URL in the form; returns the URLs, or the error message. */
  run: () => Promise<{ from: string; to: string } | { error: string }>;
};
const pendingRenames = new Map<string, RenameJob>();
const resubmitting = new WeakSet<HTMLFormElement>();
const renaming = new WeakSet<HTMLFormElement>();

/** The pending renames inside `container`, in page order (top to bottom). */
const pendingIn = (container: Element) =>
  [...pendingRenames.values()]
    .filter((job): job is RenameJob & { element: HTMLElement } => !!job.element && container.contains(job.element))
    .sort((a, b) => (a.element.compareDocumentPosition(b.element) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));

async function runRenames(jobs: RenameJob[]) {
  const urls = new Map<string, string>();
  const errors: string[] = [];
  // One at a time, top to bottom, so two fields asking for the same name get it in page order.
  for (const job of jobs) {
    const result = await job.run();
    if ("error" in result) errors.push(result.error);
    else urls.set(result.from, result.to);
  }
  if (errors.length) {
    toast.error(`An image couldn't be renamed, so nothing was saved: ${errors[0]}`);
    document.querySelector("[data-image-rename-error]")?.scrollIntoView({ block: "center", behavior: "smooth" });
  }
  return { ok: errors.length === 0, urls };
}

/**
 * Applies the renames typed into File name fields inside `container` (e.g. a dialog whose Save button
 * is not a form submit). Collects them immediately, so call it before the dialog closes.
 * Returns ok: false when one failed, and the new URL of each renamed image by its old URL.
 */
export function applyImageRenames(container: Element | null) {
  return runRenames(container ? pendingIn(container) : []);
}

async function onFormSubmit(event: SubmitEvent) {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || resubmitting.has(form)) return;
  if (renaming.has(form)) {
    // Submit pressed again while renaming: the save follows by itself.
    event.preventDefault();
    event.stopPropagation();
    return;
  }
  const jobs = pendingIn(form);
  if (!jobs.length) return;
  event.preventDefault();
  event.stopPropagation(); // the page's own handler runs on the resubmit below
  const submitter = event.submitter;
  renaming.add(form);
  try {
    const { ok } = await runRenames(jobs);
    if (!ok) return;
    await new Promise((resolve) => setTimeout(resolve, 0)); // let the page re-render with the new URLs
    resubmitting.add(form);
    try {
      const button = submitter instanceof HTMLButtonElement && submitter.form === form ? submitter : undefined;
      form.requestSubmit(button);
    } finally {
      resubmitting.delete(form);
    }
  } finally {
    renaming.delete(form);
  }
}

let listening = false;
function listenForSubmits() {
  if (listening) return;
  listening = true;
  document.addEventListener("submit", onFormSubmit, true);
}

// ── The field ──

interface ImageFileNameProps {
  url: string;
  /** Receives the image's new URL when the page is saved; store it in the form like a new upload. */
  onRenamed: (url: string) => void;
  className?: string;
}

type Status =
  | { kind: "idle" }
  | { kind: "saving" }
  | { kind: "error"; message: string }
  | { kind: "renamed"; url: string; message: string };

/**
 * The "File name" field under an image in the admin. Shows the image's file name so alt text can be
 * written to match it. Typing a new name renames the image when the page is saved (Submit): it is
 * copied to the new name and the page stores the new address. Images stored outside the website
 * (e.g. still on Dropbox) show their name read-only.
 */
export function ImageFileName({ url, onRenamed, className }: ImageFileNameProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const image = describeImageUrl(url);
  const [draft, setDraft] = useState(image.name);
  const [shownUrl, setShownUrl] = useState(url);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  // A different image was uploaded, loaded or renamed: show its name (and keep our rename message).
  if (url !== shownUrl) {
    setShownUrl(url);
    setDraft(image.name);
    if (!(status.kind === "renamed" && status.url === url)) setStatus({ kind: "idle" });
  }

  const renamable = !!image.sitePrefix;
  const slug = renamable ? renamedSlug(draft, image.extension) : "";
  const newFileName = `${slug}.${image.extension}`;
  const typedName = renamable && draft.trim() !== image.name;
  const changed = typedName && !!slug && newFileName !== image.fileName;
  const saving = status.kind === "saving";

  useEffect(() => {
    listenForSubmits();
  }, []);

  // While a new name is typed, it waits here for the page to be saved.
  useEffect(() => {
    if (!changed) return;
    pendingRenames.set(id, {
      element: rootRef.current,
      run: async () => {
        setStatus({ kind: "saving" });
        try {
          const response = await fetch("/api/admin/rename-image", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url, name: draft }),
          });
          const data = await response.json().catch(() => ({}));
          if (!response.ok) throw new Error(data?.error || "Failed to rename the image");
          const message =
            data.fileName === data.requested
              ? `Renamed to ${data.fileName}.`
              : `${data.requested} is already used by another image, so this one was named ${data.fileName}.`;
          // Re-render now, so the page's Submit handler sees the new URL.
          flushSync(() => {
            setStatus({ kind: "renamed", url: data.url, message });
            onRenamed(data.url);
          });
          return { from: url, to: data.url as string };
        } catch (error) {
          const message = error instanceof Error ? error.message : "Failed to rename the image";
          setStatus({ kind: "error", message });
          return { error: message };
        }
      },
    });
    return () => {
      pendingRenames.delete(id);
    };
  }, [changed, id, url, draft, onRenamed]);

  return (
    <div ref={rootRef} className={cn("flex w-full flex-col gap-1", className)}>
      <Label htmlFor={id} className="font-bold">File name</Label>
      <div
        className={cn(
          "flex h-9 min-w-0 items-stretch overflow-hidden rounded-[3px] border border-black/20 shadow-sm focus-within:ring-1 focus-within:ring-ring",
          (!renamable || saving) && "bg-gray-50",
        )}
      >
        <input
          id={id}
          type="text"
          value={draft}
          title={image.fileName}
          readOnly={!renamable || saving}
          spellCheck={false}
          onChange={(e) => {
            setDraft(e.target.value);
            setStatus({ kind: "idle" });
          }}
          className="min-w-0 flex-1 bg-transparent px-3 text-[14px] outline-none"
        />
        {image.extension && (
          <span className="flex shrink-0 items-center border-l border-black/10 bg-gray-50 px-2 text-[14px] text-gray-500">
            .{image.extension}
          </span>
        )}
      </div>
      {!renamable && (
        <p className="text-xs text-gray-500">
          This image is stored outside the website, so it can&apos;t be renamed here. Upload it again under the new name instead.
        </p>
      )}
      {saving && <p className="text-xs text-gray-500">Renaming to {newFileName}…</p>}
      {changed && status.kind === "idle" && (
        <p className="text-xs text-gray-500">
          Will be renamed to {newFileName} when you save.{" "}
          <button type="button" onClick={() => setDraft(image.name)} className="underline hover:text-black">
            Undo
          </button>
        </p>
      )}
      {typedName && !slug && <p className="text-xs text-red-500">Use letters or numbers in the file name.</p>}
      {status.kind === "error" && (
        <p data-image-rename-error className="text-xs text-red-500">{status.message}</p>
      )}
      {status.kind === "renamed" && !changed && <p className="text-xs text-green-700">{status.message}</p>}
    </div>
  );
}
