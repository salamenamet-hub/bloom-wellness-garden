
import React, { useEffect, useState } from "react";
import {
  getWellnessProgress,
  saveWellnessProgress
} from "../services/api";
import "./SelfCare.css";

function SelfCare({ onNavigate, onGardenNavigate, onJournalNavigate }) {
  const [waterGlasses, setWaterGlasses] = useState(0);
  const [meditationMinutes, setMeditationMinutes] = useState(0);
  const [minutes, setMinutes] = useState(5);
  const [secondsLeft, setSecondsLeft] = useState(300);
  const [isRunning, setIsRunning] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState("");

  // Load today's progress from MySQL
  useEffect(() => {
    const loadProgress = async () => {
      try {
        const progress = await getWellnessProgress();
        setWaterGlasses(Number(progress.water_glasses) || 0);
        setMeditationMinutes(Number(progress.meditation_minutes) || 0);
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoaded(true);
      }
    };

    loadProgress();
  }, []);

  // Save progress whenever it changes
  useEffect(() => {
    if (!loaded) return;

    const saveProgress = async () => {
      try {
        await saveWellnessProgress({
          waterGlasses,
          meditationMinutes
        });
        setMessage("Your progress is saved! 🌸");
      } catch (error) {
        setMessage(error.message);
      }
    };

    saveProgress();
  }, [waterGlasses, meditationMinutes, loaded]);

  // Meditation countdown
  useEffect(() => {
    if (!isRunning || secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((previous) => previous - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, secondsLeft]);

  // Record meditation when the timer finishes
  useEffect(() => {
    if (secondsLeft === 0 && isRunning) {
      setIsRunning(false);
      setMeditationMinutes((previous) => previous + minutes);
    }
  }, [secondsLeft, isRunning, minutes]);

  const chooseDuration = (duration) => {
    setMinutes(duration);
    setSecondsLeft(duration * 60);
    setIsRunning(false);
  };

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(minutes * 60);
  };

  if (!loaded) {
    return <div className="selfcare-page">Loading your wellness garden... 🌿</div>;
  }

  return (
    <div className="selfcare-page">
      <header className="selfcare-header">
        <p className="selfcare-eyebrow">A LITTLE TIME FOR YOU</p>
        <h1>Nurture Your Wellbeing 🌿</h1>
        <p>
          Slow down, take a breath, and give yourself the care you deserve.
        </p>
      </header>

      <main className="selfcare-content">
        <section className="selfcare-card breathing-card">
          <span className="selfcare-icon">🌬️</span>
          <h2>Take a Breathing Break</h2>
          <p>Follow the circle. Breathe in as it grows, and out as it shrinks.</p>

          <div className="breathing-circle">
            <span>Breathe</span>
          </div>

          <p className="breathing-hint">Inhale • Exhale • Relax</p>
        </section>

        <section className="selfcare-card meditation-card">
          <span className="selfcare-icon">🧘</span>
          <h2>Mindful Moments</h2>
          <p>Give your mind a peaceful little break.</p>

          <div className="meditation-time">{formatTime(secondsLeft)}</div>

          <div className="duration-options">
            {[1, 5, 10, 15].map((duration) => (
              <button
                key={duration}
                className={minutes === duration ? "selected" : ""}
                onClick={() => chooseDuration(duration)}
                disabled={isRunning}
              >
                {duration} min
              </button>
            ))}
          </div>

          <div className="timer-buttons">
            <button
              className="selfcare-primary-button"
              onClick={() => setIsRunning(!isRunning)}
              disabled={secondsLeft === 0}
            >
              {isRunning ? "Pause" : "Start"}
            </button>
            <button className="selfcare-secondary-button" onClick={resetTimer}>
              Reset
            </button>
          </div>

          <p>Total meditation today: {meditationMinutes} minutes 🧘</p>

          {secondsLeft === 0 && (
            <p className="timer-complete">
              Lovely work! You made time for yourself. 💚
            </p>
          )}
        </section>

        <section className="selfcare-card hydration-card">
          <span className="selfcare-icon">💧</span>
          <h2>Stay Hydrated</h2>
          <p>Keep track of your glasses of water today.</p>

          <div className="water-count">
            {waterGlasses} <span>/ 8 glasses</span>
          </div>

          <div className="water-progress">
            <div
              className="water-progress-fill"
              style={{ width: `${(waterGlasses / 8) * 100}%` }}
            />
          </div>

          <div className="water-buttons">
            <button
              className="selfcare-primary-button"
              onClick={() => setWaterGlasses((count) => Math.min(count + 1, 8))}
            >
              + Add a glass
            </button>
            <button
              className="selfcare-secondary-button"
              onClick={() => setWaterGlasses(0)}
            >
              Reset
            </button>
          </div>

          {waterGlasses === 8 && (
            <p className="timer-complete">
              Hydration goal reached! Well done! 💧
            </p>
          )}
        </section>

        <section className="selfcare-card challenge-card">
          <span className="selfcare-icon">🌻</span>
          <h2>Today's Little Challenge</h2>
          <p className="challenge-text">
            Step outside for five minutes, notice something beautiful, and
            enjoy a little fresh air.
          </p>
          <p className="challenge-note">
            Small steps can make a lovely difference.
          </p>
        </section>

        {message && (
          <p style={{ textAlign: "center", color: "#81566d" }}>
            {message}
          </p>
        )}
      </main>
    </div>
  );
}

export default SelfCare;
