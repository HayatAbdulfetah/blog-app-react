import React from "react";
import { useNavigate } from "react-router-dom";
import BlogForm from "../components/BlogForm";

function CreatePost({ setPosts }) {
  const navigate = useNavigate();

  const handleCreate = (newPost) => {
    setPosts((prevPosts) => [newPost, ...prevPosts]);
    navigate("/");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-6">
        Create New Article
      </h1>
      <BlogForm onSubmit={handleCreate} onCancel={() => navigate("/")} />
    </div>
  );
}

export default CreatePost;
