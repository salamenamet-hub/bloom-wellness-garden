
import React, { useState } from "react";

function Garden({ onNavigate, onJournalNavigate, onSelfCareNavigate }) {
  const [watered, setWatered] = useState(false);
  const [selectedFlower, setSelectedFlower] = useState(null);

  const flowers = [
    {
      id: 1,
      name: "Sunny Daisy",
      emoji: "🌼",
      category: "Happiness",
      description: "A little reminder to find joy in small things.",
      level: "Blooming beautifully",
    },
    {
      id: 2,
      name: "Pink Tulip",
      emoji: "🌷",
      category: "Self-love",
      description: "Growing through kindness and self-care.",
      level: "Growing",
    },
    {
      id: 3,
      name: "Little Lavender",
      emoji: "🪻",
      category: "Peace",
      description: "A symbol of calm moments and peaceful days.",
      level: "Just planted",
    },
    {
      id: 4,
      name: "Sunflower",
      emoji: "🌻",
      category: "Gratitude",
      description: "Always finding a little sunshine.",
      level: "Just planted",
    },
  ];

  return (
    <div className="garden-page">

      {/* NAVBAR */}
      <header className="garden-navbar">
        <a href="#home" className="logo">✿ bloom.</a>

        
        <span className="garden-profile">🌸 My Space</span>
      </header>

      <main className="garden-main">

        {/* HERO */}
        <section className="garden-hero">
          <div className="garden-hero-text">
            <span className="section-tag">
              ✿ YOUR LITTLE CORNER OF PEACE
            </span>

            <h1>
              Welcome to
              <br />
              your <span>little garden.</span>
            </h1>

            <p>
              Every little act of self-love plants a seed.
              Keep nurturing yourself and watch your garden bloom.
            </p>

            <a href="#collection" className="garden-primary-btn">
              Explore my flowers →
            </a>
          </div>

          <div className="garden-hero-art">
            <div className="garden-sun">☀️</div>
            <div className="garden-big-flower">🌷</div>
            <div className="garden-side-flower">🌼</div>
            <div className="garden-leaves">🌿</div>
            <span className="garden-floating-note">
              Your growth is beautiful ♡
            </span>
          </div>
        </section>

        {/* GARDEN STATS */}
        <section className="garden-stats">
          <div className="garden-stat">
            <span>🌸</span>
            <div>
              <strong>4</strong>
              <small>Flowers planted</small>
            </div>
          </div>

          <div className="garden-stat">
            <span>💧</span>
            <div>
              <strong>{watered ? "1" : "0"}</strong>
              <small>Watering sessions</small>
            </div>
          </div>

          <div className="garden-stat">
            <span>🌱</span>
            <div>
              <strong>Growing</strong>
              <small>Your wellness journey</small>
            </div>
          </div>
        </section>

        {/* GARDEN AREA */}
        <section className="garden-area">
          <div className="garden-section-heading">
            <div>
              <span className="section-tag">A LITTLE PLACE TO GROW</span>
              <h2>Your blooming space 🌷</h2>
              <p>Look how far your little garden has come!</p>
            </div>

            <button
              className={`water-btn ${watered ? "watered" : ""}`}
              onClick={() => setWatered(!watered)}
            >
              💧 {watered ? "Watered today!" : "Water my garden"}
            </button>
          </div>

          <div className="garden-land">
            <div className="garden-sky-decoration">
              <span>☁️</span>
              <span>🦋</span>
              <span>☁️</span>
            </div>

            <div className="garden-ground">
              {flowers.map((flower) => (
                <button
                  className="garden-plant"
                  key={flower.id}
                  onClick={() => setSelectedFlower(flower)}
                >
                  <span className="plant-flower">
                    {flower.emoji}
                  </span>
                  <span className="plant-stem">🌱</span>
                  <span className="plant-name">
                    {flower.name}
                  </span>
                </button>
              ))}
            </div>

            <div className="garden-ground-decoration">
              🌿 🌱 🍄 🌿 🌱 🌿
            </div>
          </div>

          {watered && (
            <p className="water-message">
              ✨ Your garden feels refreshed! Keep taking care of yourself.
            </p>
          )}
        </section>

        {/* COLLECTION */}
        <section className="flower-collection" id="collection">
          <div className="garden-section-heading">
            <div>
              <span className="section-tag">YOUR LITTLE COLLECTION</span>
              <h2>Flowers of your journey 🌼</h2>
              <p>Each flower represents a beautiful part of you.</p>
            </div>
          </div>

          <div className="flower-grid">
            {flowers.map((flower) => (
              <article className="flower-card" key={flower.id}>
                <div className="flower-card-image">
                  <span>{flower.emoji}</span>
                </div>

                <span className="flower-category">
                  {flower.category}
                </span>

                <h3>{flower.name}</h3>

                <p>{flower.description}</p>

                <small>🌱 {flower.level}</small>

                <button
                  onClick={() => setSelectedFlower(flower)}
                >
                  Learn more →
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* MOTIVATION */}
        <section className="garden-message">
          <span>🌻</span>
          <h2>
            "Just like flowers, you need time,
            patience and a little sunshine to grow."
          </h2>
          <p>Be gentle with yourself. You're doing beautifully. ♡</p>
        </section>

      </main>

      {/* FLOWER DETAILS */}
      {selectedFlower && (
        <div
          className="flower-modal-overlay"
          onClick={() => setSelectedFlower(null)}
        >
          <div
            className="flower-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedFlower(null)}
            >
              ×
            </button>

            <span>{selectedFlower.emoji}</span>
            <small>{selectedFlower.category}</small>
            <h2>{selectedFlower.name}</h2>
            <p>{selectedFlower.description}</p>
            <p className="modal-level">
              🌱 {selectedFlower.level}
            </p>

            <button
              className="garden-primary-btn"
              onClick={() => setSelectedFlower(null)}
            >
              Back to my garden
            </button>
          </div>
        </div>
      )}

      <footer className="footer">
        <a href="#home" className="logo">✿ bloom.</a>
        <p>Growing gently, one day at a time.</p>
        <span>Made with love & little flowers 🌸</span>
      </footer>

    </div>
  );
}

export default Garden;
