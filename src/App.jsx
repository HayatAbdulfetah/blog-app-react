import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Bookmarks from "./pages/Bookmarks";
import BlogDetails from "./pages/BlogDetails";
import CreatePost from "./pages/CreatePost";
import NotFound from "./pages/NotFound";

function App() {
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem("blog_posts");
    return saved ? JSON.parse(saved) : [];
  });

  const [loading, setLoading] = useState(posts.length === 0);

  useEffect(() => {
    if (posts.length === 0) {
      fetch("https://dummyjson.com/posts?limit=12")
        .then((res) => res.json())
        .then((data) => {
          const postsWithComments = data.posts.map((post) => ({
            ...post,
            commentsCount: Math.floor(Math.random() * 15),
          }));
          setPosts(postsWithComments);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching posts:", err);
          setLoading(false);
        });
    }
  }, []);

  useEffect(() => {
    if (posts.length > 0) {
      localStorage.setItem("blog_posts", JSON.stringify(posts));
    }
  }, [posts]);

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 flex flex-col">
      <Navbar />

      {/* Changed flex-grow to grow here to satisfy Tailwind IntelliSense */}
      <main className="grow">
        {loading ? (
          <div className="flex justify-center items-center py-20 text-gray-500 font-medium">
            Loading posts...
          </div>
        ) : (
          <Routes>
            <Route path="/" element={<Home posts={posts} />} />
            <Route
              path="/create"
              element={<CreatePost setPosts={setPosts} />}
            />
            <Route path="/bookmarks" element={<Bookmarks />} />
            <Route path="/post/:id" element={<BlogDetails />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        )}
      </main>
    </div>
  );
}

export default App;