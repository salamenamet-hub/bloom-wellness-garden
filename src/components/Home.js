
import React, { useState } from "react";
import "../styles/Home.css";
function Home({ onNavigate, onJournalNavigate, onSelfCareNavigate }) {
  const [mood, setMood] = useState("");
  const [completed, setCompleted] = useState([]);

  const moods = [
    { emoji: "😊", name: "Happy" },
    { emoji: "😌", name: "Calm" },
    { emoji: "🥰", name: "Loved" },
    { emoji: "😔", name: "Sad" },
    { emoji: "😫", name: "Stressed" },
  ];

  const activities = [
    {
      id: 1,
      emoji: "🧘🏻‍♀️",
      title: "Mindful Moments",
      description: "Take a deep breath and find your peace.",
      duration: "5 minutes",
      color: "lavender",
    },
    {
      id: 2,
      emoji: "📖",
      title: "Gratitude Journal",
      description: "Write down three things you're grateful for.",
      duration: "10 minutes",
      color: "peach",
    },
    {
      id: 3,
      emoji: "💧",
      title: "Drink Water",
      description: "A little hydration goes a long way.",
      duration: "2 minutes",
      color: "blue",
    },
  ];

  const toggleActivity = (id) => {
    setCompleted((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const progress = Math.round(
    (completed.length / activities.length) * 100
  );

  return (
    <div className="bloom">

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo">
          <span>✿</span> bloom.
        </a>

      


        <a href="#mood" className="profile-btn">
          ♡ My Space
        </a>
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">
              ✿ YOUR LITTLE WELLNESS GARDEN
            </span>

            <h1>
              Grow through
              <br />
              what you <span>go through.</span>
            </h1>

            <p>
              A little space to slow down, reconnect with
              yourself, and bloom at your own pace.
              Because beautiful things take time.
            </p>

            <div className="hero-buttons">
              <a href="#activities" className="primary-btn">
                Start your day <span>→</span>
              </a>

              <a href="#garden" className="secondary-btn">
                Explore my garden 🌱
              </a>
            </div>

            <div className="hero-reminder">
              🌼 Today is another chance to grow.
            </div>
          </div>

          <div className="hero-art">
            <div className="sun"></div>
            <span className="floating flower-one">🌼</span>
            <span className="floating flower-two">✨</span>

            <div className="main-flower">🌷</div>
            <div className="little-plant">🌿</div>

            <div className="floating-message message-one">
              ✨ You are growing!
            </div>

            <div className="floating-message message-two">
              ♡ Take it slowly
            </div>
          </div>
        </section>

        {/* WELCOME */}
        <section className="welcome" id="mood">
          <div>
            <span className="section-tag">YOUR DAILY CHECK-IN</span>
            <h2>Hello, sunshine! ☀️</h2>
            <p>Let's make today a little more beautiful.</p>
          </div>

          <div className="welcome-note">
            <span>🌸</span>
            <div>
              <strong>A fresh new day</strong>
              <small>One day at a time.</small>
            </div>
          </div>
        </section>

        {/* MOOD TRACKER */}
        <section className="mood-card">
          <div className="card-heading">
            <div>
              <span className="section-tag">MOOD GARDEN</span>
              <h3>How's your heart today?</h3>
              <p>Every feeling deserves a little space.</p>
            </div>

            <span className="heart-decoration">♡</span>
          </div>

          <div className="mood-list">
            {moods.map((item) => (
              <button
                key={item.name}
                onClick={() => setMood(item.name)}
                className={`mood-item ${
                  mood === item.name ? "selected" : ""
                }`}
              >
                <span>{item.emoji}</span>
                <small>{item.name}</small>
              </button>
            ))}
          </div>

          {mood && (
            <div className="mood-response">
              🌷 You're feeling {mood.toLowerCase()} today.
              Thank you for checking in with yourself!
            </div>
          )}
        </section>

        {/* PROGRESS */}
        <section className="progress-section" id="garden">
          <div className="section-heading">
            <div>
              <span className="section-tag">LITTLE STEPS, BIG GROWTH</span>
              <h2>Your daily growth 🌱</h2>
            </div>
            <span className="today-label">Today's progress</span>
          </div>

          <div className="progress-card">
            <div className="progress-top">
              <div className="progress-message">
                <span>🌻</span>
                <div>
                  <h3>You're doing lovely!</h3>
                  <p>Every little step helps your garden grow.</p>
                </div>
              </div>

              <div className="progress-count">
                <strong>{completed.length}/{activities.length}</strong>
                <small>completed</small>
              </div>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <small>{progress}% of your daily activities completed ♡</small>
          </div>
        </section>

        {/* ACTIVITIES */}
        <section className="activities-section" id="activities">
          <div className="section-heading">
            <div>
              <span className="section-tag">A LITTLE LOVE FOR YOU</span>
              <h2>Today's self-care 🌸</h2>
            </div>
            <span className="today-label">Choose your ritual</span>
          </div>

          <div className="activity-grid">
            {activities.map((activity) => {
              const isCompleted = completed.includes(activity.id);

              return (
                <article
                  className={`activity-card ${activity.color}`}
                  key={activity.id}
                >
                  <div className="activity-top">
                    <span className="activity-emoji">
                      {activity.emoji}
                    </span>
                    <span className="activity-time">
                      {activity.duration}
                    </span>
                  </div>

                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>

                  <button
                    className={`activity-btn ${
                      isCompleted ? "done" : ""
                    }`}
                    onClick={() => toggleActivity(activity.id)}
                  >
                    {isCompleted ? "Completed ✓" : "Mark as done →"}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* JOURNAL REMINDER */}
        <section className="journal-banner" id="journal">
          <div>
            <span className="section-tag">A MOMENT FOR YOURSELF</span>
            <h2>Your thoughts deserve a little garden too. ♡</h2>
            <p>
              Make room for your feelings, dreams,
              and little everyday victories.
            </p>
          </div>

          <span className="journal-emoji">📔</span>
        </section>

        {/* QUOTE */}
        <section className="quote-section">
          <span className="quote-mark">“</span>

          <h2>
            You don't have to bloom every day.
            <br />
            Even resting is part of growing.
          </h2>

          <p>A gentle reminder from your garden ♡</p>

          <div className="quote-flowers">🌷 🌼 🌷</div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">✿ bloom.</a>

        <p>Growing gently, one day at a time.</p>

        <span>Made with love & little flowers 🌸</span>
      </footer>

    </div>
  );
}

export default Home;
