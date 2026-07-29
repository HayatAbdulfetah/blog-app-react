import React, { useState } from "react";
import { Link } from "react-router-dom";
import BlogCard from "../components/BlogCard";

function Home({ posts }) {
  const [selectedTag, setSelectedTag] = useState(null);

  // Extract all unique tags
  const allTags = Array.from(new Set(posts.flatMap((p) => p.tags || [])));

  // Filter posts by active tag
  const filteredPosts = selectedTag
    ? posts.filter((p) => p.tags && p.tags.includes(selectedTag))
    : posts;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Top Bar with Create Post Button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">
            Latest Articles
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Explore insightful posts and discussions
          </p>
        </div>
        <Link
          to="/create"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg shadow-sm transition-colors"
        >
          + Create Post
        </Link>
      </div>

      {/* Tag Filter Section */}
      {allTags.length > 0 && (
        <div className="mb-8 bg-gray-50 p-4 rounded-xl border border-gray-200">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Filter by Tag
            </span>
            {selectedTag && (
              <button
                onClick={() => setSelectedTag(null)}
                className="text-xs text-blue-600 hover:underline font-medium"
              >
                Clear Filter
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedTag === tag
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Posts List */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No posts found matching tag "#{selectedTag}".
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <BlogCard
              key={post.id}
              post={post}
              onSelectTag={(tag) => setSelectedTag(tag)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
