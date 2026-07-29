import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAtom } from "jotai";
import { bookmarksAtom } from "../atoms/bookmarkAtoms";
import { BsBookmarkFill } from "react-icons/bs";

function Navbar() {
  const location = useLocation();
  const [bookmarks] = useAtom(bookmarksAtom);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-xl font-extrabold text-blue-600 flex items-center gap-2"
        >
          <span>DevBlog</span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center space-x-6">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors ${
              location.pathname === "/"
                ? "text-blue-600 font-semibold"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Home
          </Link>

          <Link
            to="/create"
            className={`text-sm font-medium transition-colors ${
              location.pathname === "/create"
                ? "text-blue-600 font-semibold"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            + Create Post
          </Link>

          <Link
            to="/bookmarks"
            className={`flex items-center gap-1.5 text-sm font-medium transition-colors relative ${
              location.pathname === "/bookmarks"
                ? "text-blue-600 font-semibold"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <BsBookmarkFill className="text-base" />
            <span>Bookmarks</span>

            {bookmarks.length > 0 && (
              <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full ml-1">
                {bookmarks.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
