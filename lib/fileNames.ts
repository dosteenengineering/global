// File-name helpers shared by the server (uploads, renames) and the admin's browser (file name field).

/** Splits a file name into a URL-safe slug and a lowercase extension ("Garage Door (1).JPG" -> garage-door-1, jpg). */
export function splitFileName(originalName: string) {
  const dot = originalName.lastIndexOf(".");
  const baseName = dot > 0 ? originalName.slice(0, dot) : originalName;
  const extension = dot > 0 ? originalName.slice(dot + 1).toLowerCase().replace(/[^a-z0-9]/g, "") : "";
  const slug =
    baseName
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80)
      .replace(/-+$/, "") || "file";
  return { slug, extension };
}

/**
 * The slug a new name for a file with `extension` becomes ("Fire Curtain, Dubai" -> fire-curtain-dubai).
 * A typed extension is ignored: renaming never changes a file's type. Empty when nothing usable is typed.
 */
export function renamedSlug(newName: string, extension: string) {
  const base = newName.trim().replace(new RegExp(`\\.${extension}$`, "i"), "");
  if (!/[a-z0-9]/i.test(base)) return "";
  return splitFileName(`${base}.${extension}`).slug;
}

// Images uploaded through the admin live in Blob under images/<name> and are served at
// /images/<name> on our domain (stored as that relative URL, or occasionally as an absolute one).
const SITE_IMAGE_URL = /^((?:https?:\/\/(?:www\.)?dosteen\.com)?\/images\/)([^/?#]+)$/i;

/**
 * Describes an image URL for the admin's file name field: its file name, and whether it can be
 * renamed (only images in our own storage can; Dropbox and other external images cannot).
 */
export function describeImageUrl(url: string) {
  const site = SITE_IMAGE_URL.exec(url.trim());
  const lastSegment = url.split(/[?#]/)[0].split("/").pop() ?? "";
  let fileName = site ? site[2] : lastSegment;
  try {
    fileName = decodeURIComponent(fileName);
  } catch {
    // Keep the raw name when it isn't valid percent-encoding.
  }
  const dot = fileName.lastIndexOf(".");
  return {
    fileName,
    name: dot > 0 ? fileName.slice(0, dot) : fileName,
    extension: dot > 0 ? fileName.slice(dot + 1).toLowerCase() : "",
    // Prefix to keep when building the renamed URL ("/images/" or "https://www.dosteen.com/images/").
    // Null for anything that isn't a plain file directly in images/ (e.g. an encoded "../").
    sitePrefix: site && !/[\\/]|^\./.test(fileName) ? site[1] : null,
  };
}
