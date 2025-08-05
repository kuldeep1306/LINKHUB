import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import CategoryPage from './components/CategoryPage';

const categories = [
  'Technology', 'Education', 'Health', 'Finance', 'Entertainment',
  'Shopping', 'News', 'Sports', 'Travel', 'Food', 'Movies', 'Music',
  'Books', 'Gaming', 'Productivity', 'Fitness', 'Programming', 'Design',
  'Photography', 'Marketing', 'Startups', 'Fashion', 'Beauty', 'Parenting',
  'DIY & Crafts', 'Real Estate', 'Spirituality', 'Automobile', 'Memes',
  'Podcasts', 'Anime', 'Cryptocurrency', 'History', 'Science', 'AI & ML',
  'Art', 'E-learning', 'Language Learning', 'Job Portals', 'Freelancing',
  'Coding Platforms', 'Stock Market', 'Home Decor', 'Cooking',
  'Event Planning', 'Government Services', 'Forums', 'Social Media',
  'Weather', 'Travel Booking', 'Video Editing', 'Blogging', 'Pet Care',
  'Mental Health', 'Legal Services', 'Nonprofits', 'Comics & Manga',
  'Online Communities', 'Tech Reviews', 'Deals & Coupons'
];

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const toggleDarkMode = () => setDarkMode(!darkMode);

  const theme = {
    background: darkMode ? '#0f172a' : '#f2f4f8',
    text: darkMode ? '#f8fafc' : '#1e293b',
    cardBg: darkMode ? '#1e293b' : '#ffffff',
    cardText: darkMode ? '#e2e8f0' : '#0f172a',
    headerBg: darkMode ? '#020617' : '#0f172a',
    footerBg: darkMode ? '#020617' : '#0f172a'
  };

  const filteredCategories = categories.filter(cat =>
    cat.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Router>
      <div
        className="app"
        style={{
          fontFamily: 'Segoe UI, sans-serif',
          background: theme.background,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          color: theme.text,
          transition: 'background 0.5s ease, color 0.5s ease'
        }}
      >
        <header
          style={{
            background: theme.headerBg,
            color: '#ffffff',
            padding: '60px 20px',
            textAlign: 'center',
            boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
            position: 'relative'
          }}
        >
          <h1
            style={{
              fontSize: '3.5rem',
              margin: 0,
              letterSpacing: '2px',
              fontWeight: 'bold',
              background: 'linear-gradient(90deg, #38bdf8, #a78bfa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 0 5px rgba(167, 139, 250, 0.5)',
              transition: 'text-shadow 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.textShadow = '0 0 20px rgba(167, 139, 250, 0.9)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.textShadow = '0 0 5px rgba(167, 139, 250, 0.5)';
            }}
          >
            🚀 LinkHub
          </h1>

          <p
            style={{
              fontSize: '1.4rem',
              marginTop: '12px',
              color: '#94a3b8',
              fontStyle: 'italic',
              letterSpacing: '0.5px'
            }}
          >
            🌐 Explore. Click. Connect. — Your Gateway to Everything Cool.
          </p>

          <div
            style={{
              marginTop: '30px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <input
              type="text"
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                padding: '10px 16px',
                width: '300px',
                borderRadius: '9999px',
                border: 'none',
                outline: 'none',
                fontSize: '1rem',
                color: '#1e293b',
                boxShadow: '0 0 10px rgba(255, 255, 255, 0.1)',
              }}
            />
            <span style={{ marginLeft: '-40px', color: '#64748b', pointerEvents: 'none' }}>🔍</span>
          </div>

          <button
            onClick={toggleDarkMode}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              padding: '10px 16px',
              fontSize: '0.9rem',
              borderRadius: '25px',
              border: 'none',
              cursor: 'pointer',
              background: darkMode
                ? 'linear-gradient(to right, #38bdf8, #818cf8)'
                : 'linear-gradient(to right, #3b82f6, #9333ea)',
              color: '#fff',
              fontWeight: '600',
              boxShadow: '0 0 10px rgba(129, 140, 248, 0.6)',
              transition: 'all 0.3s ease-in-out'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            {darkMode ? '🌞 Light Mode' : '🌙 Dark Mode'}
          </button>
        </header>

        <Routes>
          <Route
            path="/"
            element={
              <main style={{ padding: '40px 20px', flex: 1 }}>
                <h2
                  style={{
                    fontSize: '2.2rem',
                    marginBottom: '30px',
                    textAlign: 'center',
                    color: theme.text
                  }}
                >
                  🌐 Explore Categories
                </h2>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                    gap: '24px',
                    maxWidth: '1200px',
                    margin: '0 auto'
                  }}
                >
                  {filteredCategories.map((cat, i) => (
                    <Link
                      to={`/category/${encodeURIComponent(cat)}`}
                      key={i}
                      style={{
                        background: theme.cardBg,
                        padding: '18px 12px',
                        borderRadius: '16px',
                        textDecoration: 'none',
                        color: theme.cardText,
                        fontWeight: '600',
                        fontSize: '1rem',
                        textAlign: 'center',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        minHeight: '70px',
                        border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                        transition: 'all 0.3s ease-in-out',
                        transform: 'scale(1)'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'scale(1.07)';
                        e.currentTarget.style.background = 'linear-gradient(to right, #38bdf8, #818cf8)';
                        e.currentTarget.style.color = '#ffffff';
                        e.currentTarget.style.boxShadow = '0 0 15px rgba(129, 140, 248, 0.8)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.background = theme.cardBg;
                        e.currentTarget.style.color = theme.cardText;
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
                      }}
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              </main>
            }
          />
          <Route path="/category/:name" element={<CategoryPage />} />
        </Routes>

        <footer
          style={{
            background: theme.footerBg,
            color: '#cbd5e1',
            textAlign: 'center',
            padding: '20px 10px',
            marginTop: 'auto',
            boxShadow: '0 -3px 10px rgba(0, 0, 0, 0.1)'
          }}
        >
          <p style={{ margin: 0, fontSize: '0.95rem' }}>
            &copy; 2025 <strong style={{ color: '#fff' }}>LinkHub</strong>. All rights reserved.
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
