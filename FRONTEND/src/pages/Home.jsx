import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="home">
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">Postify</h1>

        <div className="nav-links">
          <Link to="/create-post">Create Post</Link>
          <Link to="/get-posts">Feed</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="hero">
        <h2>
          Welcome to <span>Postify</span> ✨
        </h2>

        <p>
          Postify is a mini image sharing platform where you can upload your
          moments with captions and view them instantly in your feed.
        </p>

        <div className="hero-buttons">
          <Link to="/create-post" className="btn primary">
            Create a Post 🚀
          </Link>

          <Link to="/get-posts" className="btn secondary">
            View Feed 📸
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Postify | Built with ❤️ by Titoo</p>
      </footer>
    </section>
  );
};

export default Home;
