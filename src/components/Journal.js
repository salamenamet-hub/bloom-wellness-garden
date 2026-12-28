
import React, { useState, useEffect } from "react";
import {
  getJournalEntries,
  createJournalEntry,
  updateJournalEntry,
  deleteJournalEntry
} from "../services/api";

function Journal({ onNavigate, onGardenNavigate }) {
  const [entries, setEntries] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [mood, setMood] = useState("Happy");
  const [gratitude, setGratitude] = useState(["", "", ""]);
  const [activeTab, setActiveTab] = useState("write");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const moods = [
    { emoji: "😊", name: "Happy" },
    { emoji: "😌", name: "Calm" },
    { emoji: "🥰", name: "Loved" },
    { emoji: "😔", name: "Sad" },
    { emoji: "😫", name: "Stressed" }
  ];

  // Load journal entries from the database
  useEffect(() => {
    const loadEntries = async () => {
      try {
        const data = await getJournalEntries();
        setEntries(data);
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadEntries();
  }, []);

  // Save a new entry or update an existing one
  const saveEntry = async (event) => {
    event.preventDefault();

    if (!title.trim() || !content.trim()) {
      setMessage("Please add a title and write something first. ♡");
      return;
    }

    const entryData = {
      title: title.trim(),
      content: content.trim(),
      mood,
      gratitude: gratitude.filter((item) => item.trim())
    };

    try {
      setSaving(true);
      setMessage("");

      if (editingId !== null) {
        await updateJournalEntry(editingId, entryData);

        setMessage("Your journal entry has been updated! 🌷");
      } else {
        await createJournalEntry(entryData);

        setMessage("Your little thoughts have been saved! 🌷");
      }

      const updatedEntries = await getJournalEntries();
      setEntries(updatedEntries);

      setTitle("");
      setContent("");
      setMood("Happy");
      setGratitude(["", "", ""]);
      setEditingId(null);
      setActiveTab("entries");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  // Delete an entry from the database
  const deleteEntry = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this journal entry? ♡"
    );

    if (!confirmed) return;

    try {
      await deleteJournalEntry(id);

      setEntries((previous) =>
        previous.filter((entry) => entry.id !== id)
      );

      setMessage("Journal entry deleted. 🌸");
    } catch (error) {
      setMessage(error.message);
    }
  };

  // Prepare an entry for editing
  const editEntry = (entry) => {
    setTitle(entry.title);
    setContent(entry.content);
    setMood(entry.mood || "Happy");

    let savedGratitude = [];

    try {
      savedGratitude = Array.isArray(entry.gratitude)
        ? entry.gratitude
        : JSON.parse(entry.gratitude || "[]");
    } catch {
      savedGratitude = [];
    }

    setGratitude([
      savedGratitude[0] || "",
      savedGratitude[1] || "",
      savedGratitude[2] || ""
    ]);

    setEditingId(entry.id);
    setActiveTab("write");
    setMessage("You are editing your journal entry. ♡");

    document.getElementById("write-entry")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  // Cancel editing
  const cancelEditing = () => {
    setTitle("");
    setContent("");
    setMood("Happy");
    setGratitude(["", "", ""]);
    setEditingId(null);
    setMessage("");
  };

  const updateGratitude = (index, value) => {
    setGratitude((previous) =>
      previous.map((item, i) => i === index ? value : item)
    );
  };

  // Format the date returned by MySQL
  const formatDate = (date) => {
    if (!date) return "A little moment";

    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="journal-page">

      {/* NAVIGATION */}
      <header className="journal-navbar">
        <a href="#home" className="logo">✿ bloom.</a>
        <span className="journal-profile">♡ My Space</span>
      </header>

      <main className="journal-main">

        {/* HERO */}
        <section className="journal-hero">
          <div className="journal-hero-content">
            <span className="section-tag">
              ✿ YOUR LITTLE SPACE TO REFLECT
            </span>

            <h1>
              Dear diary,
              <br />
              <span>let it all bloom.</span>
            </h1>

            <p>
              A safe little corner for your thoughts,
              feelings, dreams and everything in between.
              Your story deserves to be heard.
            </p>

            <a href="#write-entry" className="journal-primary-btn">
              Write a little note →
            </a>
          </div>

          <div className="journal-hero-art">
            <div className="journal-art-circle"></div>
            <span className="journal-book">📔</span>
            <span className="journal-art-flower">🌷</span>
            <span className="journal-art-sparkle">✨</span>
            <span className="journal-art-note">
              Your thoughts matter ♡
            </span>
          </div>
        </section>

        {/* JOURNAL STATS */}
        <section className="journal-stats">
          <div className="journal-stat">
            <span>📖</span>
            <div>
              <strong>{entries.length}</strong>
              <small>Journal entries</small>
            </div>
          </div>

          <div className="journal-stat">
            <span>🌸</span>
            <div>
              <strong>3</strong>
              <small>Gratitude prompts</small>
            </div>
          </div>

          <div className="journal-stat">
            <span>♡</span>
            <div>
              <strong>Always</strong>
              <small>A space for you</small>
            </div>
          </div>
        </section>

        {/* TABS */}
        <section className="journal-workspace" id="write-entry">

          <div className="journal-tabs">
            <button
              className={activeTab === "write" ? "tab-active" : ""}
              onClick={() => {
                setActiveTab("write");
                setMessage("");
              }}
            >
              ✍️ {editingId ? "Edit entry" : "Write an entry"}
            </button>

            <button
              className={activeTab === "entries" ? "tab-active" : ""}
              onClick={() => {
                setActiveTab("entries");
                setMessage("");
              }}
            >
              📚 My entries ({entries.length})
            </button>
          </div>

          {activeTab === "write" ? (
            <form className="journal-form" onSubmit={saveEntry}>

              <div className="journal-form-heading">
                <span className="section-tag">
                  TODAY'S REFLECTION
                </span>

                <h2>
                  {editingId ? "Edit your thoughts ♡" : "What's on your mind? ♡"}
                </h2>

                <p>
                  Take a moment, breathe, and let your thoughts flow.
                </p>
              </div>

              <label className="journal-label">
                Give your entry a title
              </label>

              <input
                className="journal-input"
                type="text"
                placeholder="e.g. A beautiful little day..."
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
              />

              <label className="journal-label">
                How are you feeling today?
              </label>

              <div className="journal-moods">
                {moods.map((item) => (
                  <button
                    type="button"
                    key={item.name}
                    className={`journal-mood ${
                      mood === item.name ? "mood-active" : ""
                    }`}
                    onClick={() => setMood(item.name)}
                  >
                    <span>{item.emoji}</span>
                    <small>{item.name}</small>
                  </button>
                ))}
              </div>

              <label className="journal-label">
                Dear diary...
              </label>

              <textarea
                className="journal-textarea"
                placeholder="Write anything that's on your heart. Your thoughts are welcome here..."
                value={content}
                onChange={(event) => setContent(event.target.value)}
                rows="8"
                required
              />

              {/* GRATITUDE */}
              <div className="gratitude-box">
                <span className="section-tag">
                  A LITTLE GRATITUDE
                </span>

                <h3>Three things I'm grateful for 🌼</h3>

                <p>
                  Little things can bring the biggest happiness.
                </p>

                {gratitude.map((item, index) => (
                  <input
                    key={index}
                    className="journal-input gratitude-input"
                    placeholder={`${index + 1}. I'm grateful for...`}
                    value={item}
                    onChange={(event) =>
                      updateGratitude(index, event.target.value)
                    }
                  />
                ))}
              </div>

              {message && (
                <p className="journal-feedback">{message}</p>
              )}

              <button
                type="submit"
                className="journal-save-btn"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId
                  ? "Update my entry ♡"
                  : "Save my little thoughts ♡"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  className="journal-primary-btn"
                  onClick={cancelEditing}
                >
                  Cancel editing
                </button>
              )}
            </form>
          ) : (
            <div className="saved-entries">

              <div className="journal-form-heading">
                <span className="section-tag">
                  YOUR LITTLE MEMORIES
                </span>

                <h2>Pages from your heart 📖</h2>

                <p>
                  Every entry is a little part of your journey.
                </p>
              </div>

              {loading ? (
                <p>Loading your little memories... 🌷</p>
              ) : entries.length === 0 ? (
                <div className="journal-empty">
                  <span>🌷</span>

                  <h3>Your journal is waiting for you.</h3>

                  <p>
                    Write your first entry and start collecting
                    little moments.
                  </p>

                  <button
                    className="journal-primary-btn"
                    onClick={() => setActiveTab("write")}
                  >
                    Write my first entry →
                  </button>
                </div>
              ) : (
                <div className="saved-entry-grid">
                  {entries.map((entry) => {
                    const entryMood = moods.find(
                      (item) => item.name === entry.mood
                    );

                    let entryGratitude = [];

                    try {
                      entryGratitude = Array.isArray(entry.gratitude)
                        ? entry.gratitude
                        : JSON.parse(entry.gratitude || "[]");
                    } catch {
                      entryGratitude = [];
                    }

                    return (
                      <article className="saved-entry" key={entry.id}>

                        <div className="saved-entry-top">
                          <span>{entryMood?.emoji || "🌸"}</span>
                          <small>
                            {formatDate(entry.entry_date || entry.date)}
                          </small>
                        </div>

                        <h3>{entry.title}</h3>

                        <p className="saved-entry-content">
                          {entry.content}
                        </p>

                        {entryGratitude.length > 0 && (
                          <div className="saved-gratitude">
                            <strong>Grateful for:</strong>

                            {entryGratitude.map((item, index) => (
                              <small key={index}>♡ {item}</small>
                            ))}
                          </div>
                        )}

                        <div className="saved-entry-bottom">
                          <small>
                            Feeling {entry.mood || "Happy"}
                          </small>

                          <div>
                            <button
                              type="button"
                              onClick={() => editEntry(entry)}
                            >
                              Edit ✎
                            </button>

                            <button
                              type="button"
                              onClick={() => deleteEntry(entry.id)}
                              aria-label={`Delete ${entry.title}`}
                            >
                              Delete ✕
                            </button>
                          </div>
                        </div>

                      </article>
                    );
                  })}
                </div>
              )}

              {message && (
                <p className="journal-feedback">{message}</p>
              )}

            </div>
          )}
        </section>

        {/* JOURNAL QUOTE */}
        <section className="journal-quote">
          <span>🌷</span>

          <h2>
            "Your feelings are valid.
            <br />
            Your story is important.
            <br />
            Your growth is beautiful."
          </h2>

          <p>A gentle reminder from Bloom ♡</p>
        </section>

      </main>

      <footer className="footer">
        <a href="#home" className="logo">✿ bloom.</a>
        <p>Growing gently, one day at a time.</p>
        <span>Made with love & little flowers 🌸</span>
      </footer>

    </div>
  );
}

export default Journal;
