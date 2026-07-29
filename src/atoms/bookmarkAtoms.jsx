import { atom } from "jotai";

// Initialize saved bookmarks from localStorage
const initialBookmarks = JSON.parse(
  localStorage.getItem("blog_bookmarks") || "[]",
);

export const bookmarksAtom = atom(initialBookmarks);

// Derived atom to toggle bookmarks and persist to localStorage
export const toggleBookmarkAtom = atom(
  (get) => get(bookmarksAtom),
  (get, set, postToToggle) => {
    const current = get(bookmarksAtom);
    const exists = current.some((item) => item.id === postToToggle.id);
    const updated = exists
      ? current.filter((item) => item.id !== postToToggle.id)
      : [...current, postToToggle];

    localStorage.setItem("blog_bookmarks", JSON.stringify(updated));
    set(bookmarksAtom, updated);
  },
);
