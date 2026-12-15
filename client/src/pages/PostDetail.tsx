import { ArrowLeft, ArrowRight, Heart } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import type { Post } from "../types";

type PostDetailProps = {
  posts: Post[];
  onLike: (postId: string) => void;
};

function PostDetail({ posts, onLike }: PostDetailProps) {
  const { postId } = useParams();
  const post = posts.find((item) => item.id === postId);

  if (!post) {
    return (
      <div className="empty-state story-not-found">
        <strong>This story has wandered off.</strong>
        <span>It may have been moved, or it may not exist.</span>
        <Link to="/posts">Back to the journal <ArrowRight size={15} /></Link>
      </div>
    );
  }

  return (
    <article className="story-page">
      <Link className="back-link" to="/posts"><ArrowLeft size={15} /> Back to all stories</Link>
      <header className="story-header">
        <div className="story-meta">
          <span className="category-label">{post.category}</span>
          <span className="story-meta-dot">·</span>
          <span>{post.readTime}</span>
        </div>
        <h1>{post.title}</h1>
        <p className="story-deck">{post.excerpt}</p>
        <div className="story-byline">
          <span className="avatar" aria-hidden="true">{post.initials}</span>
          <span className="story-author">{post.author}</span>
          <span className="story-meta-dot">·</span>
          <span>{post.time}</span>
          <button
            className={`icon-action story-like${post.liked ? " is-liked" : ""}`}
            type="button"
            onClick={() => onLike(post.id)}
            aria-label={`${post.liked ? "Unlike" : "Like"} ${post.title}`}
            aria-pressed={post.liked}
          >
            <Heart size={16} />
            <span>{post.likes}</span>
          </button>
        </div>
      </header>
      <div className="story-divider"><span>MONO JOURNAL</span><span>✳</span><span>ENDLESS NOTES</span></div>
      <div className="story-body">
        <p>{post.body}</p>
        <p className="story-signoff">Thanks for reading. Take what you need, leave the rest.</p>
      </div>
      <footer className="story-footer">
        <span>FILED UNDER <strong>{post.category.toUpperCase()}</strong></span>
        <Link to="/posts">More stories <ArrowRight size={15} /></Link>
      </footer>
    </article>
  );
}

export default PostDetail;
