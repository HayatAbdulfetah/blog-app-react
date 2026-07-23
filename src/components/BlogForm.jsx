import { useState } from "react";

function BlogForm({ onSubmit }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      alert("Please fill in all fields");
      return;
    }

    onSubmit({
      title,
      body,
    });

    setTitle("");
    setBody("");
  }

  return (
    <form onSubmit={handleSubmit} className="blog-form">
      <input
        type="text"
        placeholder="Blog title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Write your post..."
        rows="8"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <button type="submit">Create Post</button>
    </form>
  );
}

export default BlogForm;
