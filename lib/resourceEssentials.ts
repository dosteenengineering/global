export function typeToId(type: string) {
  const map: Record<string, string> = {
    technicalDocuments: "technical-documents",
    bimCadFiles: "bim-cad-files",
    videosDemos: "videos-demos",
    brochures: "brochures-catalogues",
    certifications: "certifications-compliance",
    installationMaintenance: "installation-maintenance",
  };
  return map[type] ?? type;
}

export function typeToLabel(type: string) {
  const map: Record<string, string> = {
    technicalDocuments: "Technical Documents",
    bimCadFiles: "BIM Files",
    videosDemos: "Videos & Demos",
    brochures: "Brochures & catalogues",
    certifications: "Certifications & Compliance",
    installationMaintenance: "Installation & Maintenance",
  };
  return map[type] ?? type;
}

export function inferFileType(tags: string[] = []) {
  const fileTypes = ["PDF", "DWG", "RVT", "IFC", "DXF"];
  return tags.find((t) => fileTypes.includes(t.toUpperCase())) ?? "PDF";
}

/** A file's format from its URL ("…/bi-fold-door.ifc" or "…/spec.pdf?dl=1" → "IFC" / "PDF"); "" if none. */
export function fileFormat(url: string = "") {
  const path = url.split(/[?#]/)[0];
  const match = /\.([a-z0-9]{2,5})$/i.exec(path.slice(path.lastIndexOf("/") + 1));
  return match ? match[1].toUpperCase() : "";
}

export function inferBimType(columnTitle: string = "") {
  const match = columnTitle.match(/\(([^)]+)\)/);
  return match ? match[1].toUpperCase() : columnTitle.toUpperCase();
}