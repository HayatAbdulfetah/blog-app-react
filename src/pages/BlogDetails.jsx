import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useAtom } from "jotai";
import { bookmarksAtom, toggleBookmarkAtom } from "../atoms/bookmarkAtoms";
import {
  BsBookmark,
  BsBookmarkFill,
  BsHeart,
  BsChatDots,
  BsArrowLeft,
} from "react-icons/bs";

function BlogDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [bookmarks] = useAtom(bookmarksAtom);
  const [, toggleBookmark] = useAtom(toggleBookmarkAtom);

  useEffect(() => {
    Promise.all([
      fetch(`https://dummyjson.com/posts/${id}`).then((res) => res.json()),
      fetch(`https://dummyjson.com/posts/${id}/comments`).then((res) =>
        res.json(),
      ),
    ])
      .then(([postData, commentsData]) => {
        setPost(postData);
        setComments(commentsData.comments || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching article:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-500">Loading article...</div>
    );
  }

  if (!post) {
    return (
      <div className="text-center py-20 text-gray-500">Post not found.</div>
    );
  }

  const isBookmarked = bookmarks.some((b) => b.id === post.id);

  const likesCount =
    typeof post.reactions === "object"
      ? (post.reactions?.likes ?? 0)
      : (post.reactions ?? 0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600 mb-6 transition-colors"
      >
        <BsArrowLeft /> Back to Articles
      </Link>

      <article className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
        <div className="flex justify-between items-start mb-4 gap-4">
          <h1 className="text-3xl font-bold text-gray-900">{post.title}</h1>
          <button
            onClick={() => toggleBookmark(post)}
            className="text-2xl text-blue-600 hover:scale-110 transition-transform"
            title={isBookmarked ? "Remove Bookmark" : "Save Bookmark"}
          >
            {isBookmarked ? (
              <BsBookmarkFill />
            ) : (
              <BsBookmark className="text-gray-400 hover:text-blue-600" />
            )}
          </button>
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="bg-blue-50 text-blue-600 text-xs font-medium px-3 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          {post.body}
        </p>

        <div className="flex items-center space-x-6 pt-6 border-t border-gray-100 text-gray-600">
          <span className="flex items-center gap-2 text-rose-500 font-semibold">
            <BsHeart className="text-xl" /> {likesCount} Likes
          </span>
          <span className="flex items-center gap-2 text-indigo-500 font-semibold">
            <BsChatDots className="text-xl" /> {comments.length} Comments
          </span>
        </div>
      </article>

      <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">
          Comments ({comments.length})
        </h2>

        {comments.length === 0 ? (
          <p className="text-gray-500 text-sm">
            No comments on this article yet.
          </p>
        ) : (
          <div className="space-y-4">
            {comments.map((comment) => (
              <div
                key={comment.id}
                className="p-4 bg-gray-50 rounded-lg border border-gray-100"
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-semibold text-gray-800 text-sm">
                    {comment.user?.username || "Anonymous"}
                  </span>
                </div>
                <p className="text-gray-600 text-sm">{comment.body}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default BlogDetails;
