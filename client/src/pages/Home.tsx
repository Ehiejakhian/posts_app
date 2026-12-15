import { ArrowRight, ArrowUpRight, Bookmark, Feather, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import PostCard from "../components/PostCard";
import type { Post } from "../types";

const currentYear = new Date().getFullYear();

type HomeProps = {
  posts: Post[];
  onLike: (postId: string) => void;
};

function Home({ posts, onLike }: HomeProps) {
  const recentPosts = posts.slice(0, 3);

  return (
    <div className="home-page">
      <section className="welcome-panel">
        <div className="welcome-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> A quieter kind of social</div>
          <h1>Make room<br />for <span>good thoughts.</span></h1>
          <p>A little corner of the internet for words worth keeping. Read slowly, write honestly, stay awhile.</p>
          <div className="welcome-actions">
            <Link className="button button-dark" to="/create-post">Write something <ArrowRight size={16} /></Link>
            <Link className="text-link" to="/posts">Explore stories <ArrowUpRight size={15} /></Link>
          </div>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="art-index">VOL. 01&nbsp;&nbsp; / &nbsp;&nbsp;EST. TODAY</div>
          <div className="art-paper">
            <div className="paper-top"><span>FIELD NOTES</span><span>NO. 004</span></div>
            <div className="paper-rule" />
            <div className="paper-word">Less,<br />but with<br /><em>meaning.</em></div>
            <div className="paper-bottom"><span>IDEAS IN GOOD COMPANY</span><Feather size={17} /></div>
          </div>
          <span className="art-cross">✳</span>
          <span className="art-side-note">A PLACE TO BEGIN AGAIN</span>
        </div>
      </section>

      <div className="home-layout">
        <section className="feed-section">
          <div className="section-heading">
            <div>
              <span className="section-index">01 — THE FEED</span>
              <h2>Worth your time</h2>
            </div>
            <Link className="section-link" to="/posts">View all <ArrowRight size={15} /></Link>
          </div>

          {recentPosts.length > 0 ? (
            <div className="post-list">
              {recentPosts.map((post) => <PostCard key={post.id} post={post} onLike={onLike} />)}
            </div>
          ) : (
            <div className="empty-state">
              <Bookmark size={22} />
              <strong>No stories found</strong>
              <span>Try another search, or write the first one.</span>
              <Link to="/create-post">Write a story <ArrowRight size={15} /></Link>
            </div>
          )}
        </section>

        <aside className="right-rail">
          <section className="rail-card community-card">
            <div className="rail-card-header"><span>THE IDEA</span><Sparkles size={16} /></div>
            <h3>Less noise.<br />More signal.</h3>
            <p>A space for the things you actually want to read — and the things you’ve been meaning to write.</p>
            <Link to="/create-post">Make your mark <ArrowUpRight size={15} /></Link>
          </section>

          <section className="rail-card prompt-card">
            <div className="rail-card-header"><span>A SMALL PROMPT</span><span className="prompt-number">01</span></div>
            <p>What’s something you changed your mind about?</p>
            <Link className="prompt-link" to="/create-post">Take a moment <ArrowRight size={14} /></Link>
          </section>

          <div className="rail-footer">
            <span>MADE FOR THE MARGINS</span>
            <span>© MONO JOURNAL {currentYear}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Home;
