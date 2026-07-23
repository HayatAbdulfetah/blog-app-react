import { Link } from "react-router-dom";

function BlogCard({ post }) {
  return (
    <Link to={`/blog/${post.id}`} className="blog-card">
      <h2>{post.title}</h2>

      <p>{post.body.substring(0, 100)}...</p>

      <div className="tags">
        {post.tags.map((tag) => (
          <span key={tag}>#{tag}</span>
        ))}
      </div>
    </Link>
  );
}

export default BlogCard;
