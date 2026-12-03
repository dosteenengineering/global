import "server-only";
import { BlobNotFoundError, copy, head, put } from "@vercel/blob";
import { describeImageUrl, renamedSlug, splitFileName } from "./fileNames";

// File uploads go to Vercel Blob. Site files are served under our own domain (see next.config.ts):
//   images    -> /images/<name>     (proxied)
//   videos    -> /videos/<name>     (redirected to Blob: browsers fetch video in byte ranges)
//   documents -> https://www.dosteen.com/documents/<name>   (proxied; stored as an absolute URL because
//                the Resources download gate redirects to the stored URL, which must be absolute)
// Names come from the original file name ("Garage Door (1).JPG" -> garage-door-1.jpg), with -2, -3...
// added when taken. Existing files are never overwritten: they are cached for a year as immutable.

// Fixed rather than BASE_URL: local development uses the production database.
const SITE_URL = "https://www.dosteen.com";
const ONE_YEAR = 31536000;

type Folder = "images" | "videos" | "documents";

// Only these types are accepted for the site folders, because anything stored there is served from
// www.dosteen.com (an uploaded HTML file could run scripts on our domain). SVGs go to /images, which
// is served with a sandboxing Content-Security-Policy.
const SITE_FILE_TYPES: Record<string, { folder: Folder; contentType: string }> = {
  jpg: { folder: "images", contentType: "image/jpeg" },
  jpeg: { folder: "images", contentType: "image/jpeg" },
  jfif: { folder: "images", contentType: "image/jpeg" },
  png: { folder: "images", contentType: "image/png" },
  gif: { folder: "images", contentType: "image/gif" },
  webp: { folder: "images", contentType: "image/webp" },
  avif: { folder: "images", contentType: "image/avif" },
  svg: { folder: "images", contentType: "image/svg+xml" },
  mp4: { folder: "videos", contentType: "video/mp4" },
  mov: { folder: "videos", contentType: "video/quicktime" },
  webm: { folder: "videos", contentType: "video/webm" },
  avi: { folder: "videos", contentType: "video/x-msvideo" },
  mkv: { folder: "videos", contentType: "video/x-matroska" },
  pdf: { folder: "documents", contentType: "application/pdf" },
  doc: { folder: "documents", contentType: "application/msword" },
  docx: { folder: "documents", contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
  xls: { folder: "documents", contentType: "application/vnd.ms-excel" },
  xlsx: { folder: "documents", contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" },
  dwg: { folder: "documents", contentType: "application/octet-stream" },
  dxf: { folder: "documents", contentType: "application/octet-stream" },
  rvt: { folder: "documents", contentType: "application/octet-stream" },
  rfa: { folder: "documents", contentType: "application/octet-stream" },
  // Plain text is safe to serve from our domain: browsers display it and never run it (nosniff).
  txt: { folder: "documents", contentType: "text/plain; charset=utf-8" },
  ifc: { folder: "documents", contentType: "application/octet-stream" },
};

// Content types for private uploads; any other type is stored as a download.
const PRIVATE_CONTENT_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
};

/** The file type is not allowed; the message is safe to show to the admin. */
export class UploadRejectedError extends Error {}

async function blobExists(pathname: string) {
  try {
    await head(pathname);
    return true;
  } catch (error) {
    if (error instanceof BlobNotFoundError) return false;
    throw error;
  }
}

/**
 * Picks the first free Blob pathname for a site file ("Site Clip.MOV" -> videos/site-clip.mov, or
 * site-clip-2.mov if taken). `from` skips numbers already found taken. Returns the URL to store too.
 */
export async function freeSitePath(fileName: string, from = 1) {
  const { slug, extension } = splitFileName(fileName);
  const type = SITE_FILE_TYPES[extension];
  if (!type) {
    throw new UploadRejectedError(
      `${extension ? `.${extension}` : "This"} file type can't be uploaded. Allowed: ${Object.keys(SITE_FILE_TYPES).join(", ")}.`,
    );
  }
  for (let n = from; n <= 100; n++) {
    const name = `${n === 1 ? slug : `${slug}-${n}`}.${extension}`;
    const pathname = `${type.folder}/${name}`;
    if (await blobExists(pathname)) continue;
    const url = type.folder === "documents" ? `${SITE_URL}/documents/${name}` : `/${type.folder}/${name}`;
    return { pathname, url, n, folder: type.folder, contentType: type.contentType };
  }
  throw new Error(`No free file name left for ${slug}.${extension}`);
}

/** Uploads an admin file (image, video or document) and returns the URL to store in the database. */
export async function uploadSiteFile(file: File): Promise<string> {
  let from = 1;
  for (;;) {
    const target = await freeSitePath(file.name, from);
    try {
      await put(target.pathname, file, {
        access: "public",
        contentType: target.contentType,
        addRandomSuffix: false,
        allowOverwrite: false,
        cacheControlMaxAge: ONE_YEAR,
      });
      return target.url;
    } catch (error) {
      if (!(await blobExists(target.pathname))) throw error;
      from = target.n + 1; // taken by an upload running at the same time: try the next name
    }
  }
}

// --- Renaming an image (the admin's "File name" field) ---
// Copies images/<old name> to the first free images/<new name> with the same extension; the page
// stores the new URL when the admin clicks Submit. The old file is kept: other pages, search engines
// and caches may still use its address (site files are cached for a year as immutable).

/** Renames a site image and returns its new URL, in the same form (relative or absolute) as `url`. */
export async function renameSiteImage(url: string, newName: string) {
  const current = describeImageUrl(url);
  if (!current.sitePrefix || SITE_FILE_TYPES[current.extension]?.folder !== "images") {
    throw new UploadRejectedError("Only images stored on the website can be renamed. Upload the image again to give it a new name.");
  }
  const slug = renamedSlug(newName, current.extension);
  if (!slug) {
    throw new UploadRejectedError("Enter a file name using letters or numbers.");
  }
  const requested = `${slug}.${current.extension}`;
  if (requested === current.fileName) {
    return { url, fileName: current.fileName, requested };
  }
  const source = `images/${current.fileName}`;
  if (!(await blobExists(source))) {
    throw new UploadRejectedError("This image was not found in storage, so it can't be renamed. Upload it again instead.");
  }
  let from = 1;
  for (;;) {
    const target = await freeSitePath(requested, from);
    try {
      await copy(source, target.pathname, {
        access: "public",
        contentType: target.contentType,
        addRandomSuffix: false,
        allowOverwrite: false,
        cacheControlMaxAge: ONE_YEAR,
      });
      const fileName = target.pathname.slice("images/".length);
      return { url: `${current.sitePrefix}${fileName}`, fileName, requested };
    } catch (error) {
      if (!(await blobExists(target.pathname))) throw error;
      from = target.n + 1; // taken at the same moment: try the next name
    }
  }
}

// --- Videos and documents: uploaded from the browser straight to Blob ---
// A request to a Vercel function is capped at 4.5 MB (10 MB through proxy.ts locally), too small for
// video and for large documents such as BIM models. The admin's browser asks /api/admin/upload-video
// or /api/admin/upload-document for a free name, then for a one-time upload token that only allows
// that name, the folder's file types and the size limit below; the file then goes directly to Blob.

type DirectFolder = "videos" | "documents";
const MAX_DIRECT_BYTES: Record<DirectFolder, number> = {
  videos: 500 * 1024 * 1024,
  documents: 500 * 1024 * 1024,
};

const contentTypesOf = (folder: DirectFolder) => {
  const types = new Set(Object.values(SITE_FILE_TYPES).filter((t) => t.folder === folder).map((t) => t.contentType));
  // Blob may compare text types with or without the charset; allow both forms (never "text/*").
  if (types.has("text/plain; charset=utf-8")) types.add("text/plain");
  return [...types];
};

/** Token rules for a browser upload into `folder`. Rejects any pathname that freeSitePath would not give. */
async function directUploadTokenOptions(pathname: string, folder: DirectFolder, kind: string) {
  const match = new RegExp(`^${folder}/([a-z0-9]+(?:-[a-z0-9]+)*)\\.([a-z0-9]+)$`).exec(pathname);
  if (!match || SITE_FILE_TYPES[match[2]]?.folder !== folder) {
    throw new UploadRejectedError(`Only ${kind} files can be uploaded here.`);
  }
  if (await blobExists(pathname)) {
    throw new UploadRejectedError("A file with this name was just uploaded. Please try again.");
  }
  return {
    allowedContentTypes: contentTypesOf(folder),
    maximumSizeInBytes: MAX_DIRECT_BYTES[folder],
    addRandomSuffix: false,
    allowOverwrite: false,
    cacheControlMaxAge: ONE_YEAR,
  };
}

export const videoUploadTokenOptions = (pathname: string) => directUploadTokenOptions(pathname, "videos", "video");
export const documentUploadTokenOptions = (pathname: string) => directUploadTokenOptions(pathname, "documents", "document");

/**
 * Uploads a private file (e.g. a partner applicant's trade licence or bank details). It is kept off
 * our domain and out of the site folders: stored at the Blob store's own address with a random,
 * unguessable suffix, and only linked from the admin panel.
 */
export async function uploadPrivateFile(file: File, folder: string): Promise<string> {
  const { slug, extension } = splitFileName(file.name);
  const blob = await put(`private/${folder}/${slug}${extension ? `.${extension}` : ""}`, file, {
    access: "public",
    addRandomSuffix: true,
    contentType: PRIVATE_CONTENT_TYPES[extension] ?? "application/octet-stream",
  });
  return blob.url;
}
