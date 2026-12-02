"use client";

import { MdVisibility, MdVisibilityOff } from "react-icons/md";
import { Label } from "@/components/ui/label";

// Section title with a show/hide toggle: eye = visible on the website, crossed-out eye = hidden.
// The toggle only changes the form; it is saved with Submit.
const SectionHeading = ({
  title,
  hidden,
  onToggle,
}: {
  title: string;
  hidden: boolean;
  onToggle: () => void;
}) => (
  <div className="relative">
    <Label main className="block pr-20">
      {title}
    </Label>
    <button
      type="button"
      onClick={onToggle}
      aria-label={hidden ? `Show ${title} on the website` : `Hide ${title} from the website`}
      title={hidden ? "Hidden on the website (click to show, then Submit)" : "Visible on the website (click to hide, then Submit)"}
      className={`absolute right-5 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border cursor-pointer transition-colors ${
        hidden
          ? "border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
          : "border-black/15 text-gray-700 hover:bg-gray-100"
      }`}
    >
      {hidden ? <MdVisibilityOff className="text-xl" /> : <MdVisibility className="text-xl" />}
    </button>
  </div>
);

export default SectionHeading;
