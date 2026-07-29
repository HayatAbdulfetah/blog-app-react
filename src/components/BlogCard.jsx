import React from "react";
import { Link } from "react-router-dom";
import { useAtom } from "jotai";
import { bookmarksAtom, toggleBookmarkAtom } from "../atoms/bookmarkAtoms";
import {
  BsBookmark,
  BsBookmarkFill,
  BsHeart,
  BsChatDots,
} from "react-icons/bs";

function BlogCard({ post, onSelectTag }) {
  const [bookmarks] = useAtom(bookmarksAtom);
  const [, toggleBookmark] = useAtom(toggleBookmarkAtom);

  const isBookmarked = bookmarks.some((b) => b.id === post.id);

  // Extract likes count (handles object or integer response formats)
  const likesCount =
    typeof post.reactions === "object"
      ? (post.reactions?.likes ?? 0)
      : (post.reactions ?? 0);

  // Extract comments count
  const commentsCount = post.commentsCount ?? post.comments?.length ?? 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
      <div>
        <div className="flex justify-between items-start mb-2 gap-2">
          <Link
            to={`/post/${post.id}`}
            className="hover:text-blue-600 transition-colors"
          >
            <h2 className="text-xl font-bold text-gray-800 line-clamp-2">
              {post.title}
            </h2>
          </Link>
          <button
            onClick={() => toggleBookmark(post)}
            className="text-xl text-blue-600 hover:scale-110 transition-transform p-1"
            title={isBookmarked ? "Remove Bookmark" : "Save Bookmark"}
          >
            {isBookmarked ? (
              <BsBookmarkFill className="text-blue-600" />
            ) : (
              <BsBookmark className="text-gray-400 hover:text-blue-600" />
            )}
          </button>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.body}</p>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {post.tags.map((tag) => (
              <button
                key={tag}
                onClick={() => onSelectTag && onSelectTag(tag)}
                className="bg-blue-50 text-blue-600 text-xs font-medium px-2.5 py-1 rounded-full hover:bg-blue-100 transition-colors"
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Metrics Footer */}
      <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-4">
          <span className="flex items-center gap-1.5 text-rose-500 font-medium">
            <BsHeart className="text-base" /> {likesCount}
          </span>
          <span className="flex items-center gap-1.5 text-indigo-500 font-medium">
            <BsChatDots className="text-base" /> {commentsCount}
          </span>
        </div>
        <Link
          to={`/post/${post.id}`}
          className="text-xs text-blue-600 hover:underline font-semibold"
        >
          Read More →
        </Link>
      </div>
    </div>
  );
}

export default BlogCard;
