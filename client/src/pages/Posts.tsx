import { ArrowDownWideNarrow, BookOpen, Search } from "lucide-react";
import { useMemo, useState } from "react";
import PostCard from "../components/PostCard";
import type { Post } from "../types";

type PostsProps = {
  posts: Post[];
  onLike: (postId: string) => void;
  searchQuery: string;
};

const categories = ["All", "Ideas", "Design", "Culture", "Life"];

function Posts({ posts, onLike, searchQuery }: PostsProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortByPopular, setSortByPopular] = useState(false);

  const filteredPosts = useMemo(() => {
    const categoryPosts = activeCategory === "All"
      ? posts
      : posts.filter((post) => post.category === activeCategory);
    return sortByPopular
      ? [...categoryPosts].sort((a, b) => b.likes - a.likes)
      : categoryPosts;
  }, [activeCategory, posts, sortByPopular]);

  return (
    <div className="posts-page">
      <section className="page-intro">
        <div className="page-intro-copy">
          <span className="section-index">02 — THE JOURNAL</span>
          <h1>Stories for<br />the <span>in-between.</span></h1>
          <p>Notes, ideas, and small observations from people who pay attention.</p>
        </div>
        <div className="intro-stamp" aria-hidden="true">
          <BookOpen size={23} strokeWidth={1.4} />
          <span>READ<br />AT YOUR<br />OWN PACE</span>
          <span className="stamp-number">№ 001</span>
        </div>
      </section>

      <div className="posts-toolbar">
        <div className="category-tabs" role="group" aria-label="Filter stories by category">
          {categories.map((category) => (
            <button
              aria-pressed={activeCategory === category}
              className={`category-tab${activeCategory === category ? " active" : ""}`}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
        <button
          className={`sort-button${sortByPopular ? " selected" : ""}`}
          onClick={() => setSortByPopular((current) => !current)}
          type="button"
        >
          <ArrowDownWideNarrow size={15} />
          {sortByPopular ? "Most loved" : "Latest"}
        </button>
      </div>

      <div className="results-caption">
        <span>{searchQuery ? `RESULTS FOR “${searchQuery}”` : "THE LATEST STORIES"}</span>
        <span>{String(filteredPosts.length).padStart(2, "0")} ENTRIES</span>
      </div>
      
      {filteredPosts.length > 0 ? (
        <div className="post-list posts-list">
          {filteredPosts.map((post) => <PostCard key={post.id} post={post} onLike={onLike} />)}
        </div>
      ) : (
        <div className="empty-state posts-empty">
          {searchQuery ? <Search size={22} /> : <BookOpen size={22} />}
          <strong>{searchQuery ? "Nothing on that page yet" : "A blank page"}</strong>
          <span>{searchQuery ? "Try a different search or category." : "This category is waiting for its first story."}</span>
        </div>
      )}
    </div>
  );
}

export default Posts;
