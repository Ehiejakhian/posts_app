import { useEffect, useMemo, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Posts from "./pages/Posts";
import PostDetail from "./pages/PostDetail";
import CreatePost from "./pages/CreatePost";
import { initialPosts } from "./data/posts";
import type { Post } from "./types";

function AppLayout() {
  const [posts, setPosts] = useState(initialPosts);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const darkMode = window.localStorage.getItem("mono-theme") === "dark";
    document.documentElement.classList.toggle("dark-mode", darkMode);
    setIsDarkMode(darkMode);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const visiblePosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return posts;

    return posts.filter((post) =>
      [post.title, post.excerpt, post.author, post.category].some((value) =>
        value.toLowerCase().includes(query),
      ),
    );
  }, [posts, searchQuery]);

  const pageName = location.pathname.startsWith("/posts")
    ? "The journal"
    : location.pathname === "/create-post"
      ? "Write a story"
      : "Your space";

  function toggleLike(postId: string) {
    setPosts((currentPosts) =>
      currentPosts.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          liked: !post.liked,
          likes: post.likes + (post.liked ? -1 : 1),
        };
      }),
    );
  }

  function publishPost(post: Pick<Post, "title" | "excerpt" | "body" | "category">) {
    const newPost: Post = {
      ...post,
      id: crypto.randomUUID(),
      author: "You",
      initials: "YO",
      time: "Just now",
      readTime: `${Math.max(1, Math.ceil(post.body.trim().split(/\s+/).length / 220))} min read`,
      likes: 0,
      liked: false,
    };

    setPosts((currentPosts) => [newPost, ...currentPosts]);
    setSearchQuery("");
    navigate("/posts");
  }

  function handleSearch(value: string) {
    setSearchQuery(value);
    if (value && location.pathname !== "/posts") navigate("/posts");
  }

  function toggleTheme() {
    const nextDarkMode = !isDarkMode;
    setIsDarkMode(nextDarkMode);
    document.documentElement.classList.toggle("dark-mode", nextDarkMode);
    window.localStorage.setItem("mono-theme", nextDarkMode ? "dark" : "light");
  }

  return (
    <div className="app-shell">
      <NavBar postCount={posts.length} />
      <main className="main-content">
        <Header
          pageName={pageName}
          searchQuery={searchQuery}
          isDarkMode={isDarkMode}
          onSearch={handleSearch}
          onToggleTheme={toggleTheme}
        />

        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home posts={visiblePosts} onLike={toggleLike} />} />
            <Route
              path="/posts"
              element={<Posts posts={visiblePosts} onLike={toggleLike} searchQuery={searchQuery} />}
            />
            <Route
              path="/posts/:postId"
              element={<PostDetail posts={posts} onLike={toggleLike} />}
            />
            <Route path="/create-post" element={<CreatePost onPublish={publishPost} />} />
            <Route path="*" element={<Home posts={visiblePosts} onLike={toggleLike} />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter basename="/posts_app">
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
