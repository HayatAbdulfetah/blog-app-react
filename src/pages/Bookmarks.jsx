import React from "react";
import { useAtom } from "jotai";
import { bookmarksAtom, toggleBookmarkAtom } from "../atoms/bookmarkAtoms";
import BlogCard from "../components/BlogCard";

function Bookmarks() {
  const [bookmarks] = useAtom(bookmarksAtom);
  const [, toggleBookmark] = useAtom(toggleBookmarkAtom);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">
          Saved Bookmarks
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {bookmarks.length} {bookmarks.length === 1 ? "article" : "articles"}{" "}
          saved
        </p>
      </div>

      {bookmarks.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-12 text-center text-gray-500">
          <p className="text-lg font-medium">No saved bookmarks yet.</p>
          <p className="text-sm text-gray-400 mt-1">
            Bookmark posts from the Home feed to view them here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookmarks.map((post) => (
            <div
              key={post.id}
              className="flex flex-col justify-between bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
            >
              <BlogCard post={post} />
              <div className="p-4 bg-gray-50 border-t border-gray-100">
                <button
                  onClick={() => toggleBookmark(post)}
                  className="w-full py-2 px-4 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  Remove Bookmark
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Bookmarks;
