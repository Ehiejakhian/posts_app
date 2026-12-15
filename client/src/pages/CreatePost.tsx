import { ArrowLeft, ArrowUpRight, Check, Feather, Send } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import type { Post } from "../types";

type CreatePostProps = {
  onPublish: (post: Pick<Post, "title" | "excerpt" | "body" | "category">) => void;
};

function CreatePost({ onPublish }: CreatePostProps) {
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState("Ideas");

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    onPublish({ title: title.trim(), excerpt: excerpt.trim(), body: body.trim(), category });
  }

  const wordCount = body.trim() ? body.trim().split(/\s+/).length : 0;

  return (
    <div className="create-page">
      <div className="create-heading">
        <Link className="back-link" to="/posts"><ArrowLeft size={15} /> Back to stories</Link>
        <span className="section-index">03 — YOUR TURN</span>
        <h1>Put it into<br /><span>words.</span></h1>
        <p>No perfect opening required. Start where you are.</p>
      </div>

      <div className="writing-layout">
        <form className="writing-form" onSubmit={handleSubmit}>
          <div className="form-topline">
            <span><Feather size={15} /> NEW STORY</span>
            <span className="draft-status"><span /> DRAFTING</span>
          </div>

          <label className="form-label" htmlFor="post-title">Title <span>REQUIRED</span></label>
          <input
            autoFocus
            id="post-title"
            className="title-input"
            maxLength={100}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Give this thought a name..."
            required
            value={title}
          />
          <div className="field-meta"><span>Make it yours. You can always change it.</span><span>{title.length}/100</span></div>

          <label className="form-label" htmlFor="post-excerpt">A short introduction <span>REQUIRED</span></label>
          <textarea
            id="post-excerpt"
            className="excerpt-input"
            maxLength={180}
            onChange={(event) => setExcerpt(event.target.value)}
            placeholder="A sentence to invite someone in..."
            required
            rows={2}
            value={excerpt}
          />
          <div className="field-meta"><span>This is the first thing readers will see.</span><span>{excerpt.length}/180</span></div>

          <label className="form-label" htmlFor="post-body">Your story <span>REQUIRED</span></label>
          <textarea
            id="post-body"
            className="body-input"
            onChange={(event) => setBody(event.target.value)}
            placeholder={"Write the thing you came here to write.\n\nTake your time."}
            required
            rows={9}
            value={body}
          />
          <div className="field-meta"><span>There’s no rush to get it right.</span><span>{wordCount} words</span></div>

          <div className="form-bottom">
            <label className="category-select-label" htmlFor="post-category">Filed under</label>
            <select id="post-category" onChange={(event) => setCategory(event.target.value)} value={category}>
              <option>Ideas</option>
              <option>Design</option>
              <option>Culture</option>
              <option>Life</option>
            </select>
            <button className="button button-dark publish-button" type="submit">
              Publish story <Send size={15} />
            </button>
          </div>
        </form>

        <aside className="writing-aside">
          <div className="aside-note">
            <span className="aside-note-icon"><Check size={17} /></span>
            <span className="section-index">A GENTLE REMINDER</span>
            <p>Your words don’t need to be loud to matter.</p>
            <span className="aside-note-mark">— M.</span>
          </div>
          <div className="aside-tip">
            <span>GOOD TO KNOW</span>
            <p>Your story is shared with the Mono community as soon as you publish.</p>
            <Link to="/posts">Read the journal <ArrowUpRight size={14} /></Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default CreatePost;
