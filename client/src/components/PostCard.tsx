import { ArrowUpRight, Heart, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import type { Post } from "../types";
import PostCardTemplateImage from "../assets/post-card-image.jpg";

type PostCardProps = {
  post: Post;
  onLike: (postId: string) => void;
};

function PostCard({ post, onLike }: PostCardProps) {
  return (
    <article className="post-card" id={post.id}>
      <div className="post-card-image">
        <img src={PostCardTemplateImage} alt="Post card Img"/>
      </div>
      <div className="post-card-topline">
        <span className="category-label">{post.category}</span>
        <span className="post-time">{post.time}</span>
      </div>
      <Link className="post-card-title" to={`/posts/${post.id}`}>
        <h3>{post.title}</h3>
        <ArrowUpRight size={18} aria-hidden="true" />
      </Link>
      <p className="post-excerpt">{post.excerpt}</p>
      <div className="post-card-footer">
        <div className="author-block">
          <span className="avatar" aria-hidden="true">{post.initials}</span>
          <span>{post.author}</span>
          <span className="footer-dot">·</span>
          <span className="read-time">{post.readTime}</span>
        </div>
        <div className="post-actions">
          <button
            className={`icon-action${post.liked ? " is-liked" : ""}`}
            type="button"
            onClick={() => onLike(post.id)}
            aria-label={`${post.liked ? "Unlike" : "Like"} ${post.title}`}
            aria-pressed={post.liked}
          >
            <Heart size={16} />
            <span>{post.likes}</span>
          </button>
          <Link className="icon-action comment-action" to={`/posts/${post.id}`} aria-label="Read story">
            <MessageCircle size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
