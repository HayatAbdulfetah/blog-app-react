import { useNavigate } from "react-router-dom";
import BlogForm from "../components/BlogForm";
import { createPost } from "../services/blogService";

function CreatePost() {
  const navigate = useNavigate();

  async function handleCreate(post) {
    try {
      await createPost(post);

      alert("Post created successfully!");

      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div className="page">
      <h1>Create New Blog</h1>

      <BlogForm onSubmit={handleCreate} />
    </div>
  );
}

export default CreatePost;
