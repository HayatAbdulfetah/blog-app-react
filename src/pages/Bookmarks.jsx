import { useAtom } from "jotai";
import { bookmarksAtom } from "../atoms/bookmarkAtoms";
import BlogCard from "../components/BlogCard";

function Bookmarks() {
  const [bookmarks] = useAtom(bookmarksAtom);

  return (
    <div className="page">
      <h1>Bookmarks</h1>

      {bookmarks.length === 0 ? (
        <p>No bookmarked posts.</p>
      ) : (
        <div className="posts-container">
          {bookmarks.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Bookmarks;
