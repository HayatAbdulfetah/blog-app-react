import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAtom } from "jotai";

import { bookmarksAtom } from "../atoms/bookmarkAtoms";
import { getPost, getComments } from "../services/blogService";

function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [bookmarks, setBookmarks] = useAtom(bookmarksAtom);

  useEffect(() => {
    async function loadData() {
      try {
        const postData = await getPost(id);
        const commentsData = await getComments(id);

        setPost(postData);
        setComments(commentsData);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id]);

  function handleBookmark() {
    const exists = bookmarks.find((item) => item.id === post.id);

    if (!exists) {
      setBookmarks((prev) => [...prev, post]);
    }
  }

  if (loading) return <h2>Loading...</h2>;

  if (error) return <h2>{error}</h2>;

  return (
    <div className="details-page">
      <button onClick={() => navigate("/")}>← Back</button>

      <h1>{post.title}</h1>

      <p>{post.body}</p>

      <div className="tags">
        {post.tags.map((tag) => (
          <span key={tag}>#{tag}</span>
        ))}
      </div>

      <button onClick={handleBookmark}> ⭐ Add to Bookmarks </button>

      <h2>Comments</h2>

      {comments.map((comment) => (
        <div key={comment.id} className="comment">
          <h4>{comment.user.username}</h4>

          <p>{comment.body}</p>
        </div>
      ))}
    </div>
  );
}

export default BlogDetails;
