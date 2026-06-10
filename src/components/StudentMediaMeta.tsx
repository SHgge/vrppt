import { useEffect } from "react";
import { studentMedia } from "../data/content";

/**
 * Keeps children's photos out of image search while leaving the marketing page
 * indexable for enrollment: when `studentMedia.noindexImages` is on, injects
 * `<meta name="robots" content="noimageindex, max-image-preview:none">`.
 * Toggled purely from content.ts — no rebuild of markup needed.
 */
export default function StudentMediaMeta() {
  useEffect(() => {
    const id = "ics-student-media-robots";
    const existing = document.head.querySelector<HTMLMetaElement>(`meta#${id}`);

    if (studentMedia.noindexImages) {
      const tag = existing ?? document.createElement("meta");
      tag.id = id;
      tag.name = "robots";
      tag.content = "noimageindex, max-image-preview:none";
      if (!existing) document.head.appendChild(tag);
    } else if (existing) {
      existing.remove();
    }
  }, []);

  return null;
}
