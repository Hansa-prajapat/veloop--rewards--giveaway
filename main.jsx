import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const giveaways = [
  { id: 1, name: "iPhone 15 Pro", fee: 250, winners: 1, ends: "2d 14h", emoji: "📱", status: "Active" },
  { id: 2, name: "Gaming Laptop", fee: 500, winners: 2, ends: "5d 08h", emoji: "💻", status: "Active" },
  { id: 3, name: "Smart Watch", fee: 250, winners: 3, ends: "8d 03h", emoji: "⌚", status: "Upcoming" }
];

function App() {
  const [selected, setSelected] = useState(null);
  const [joined, setJoined] = useState(false);

  return (
    <div className="app">
      <header className="nav">
        <div className="brand">VELOOP <span>Rewards</span></div>
        <button className="wallet">Wallet: 1,250 VEs</button>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">VELOOP REWARDS GIVEAWAY</p>
          <h1>Rewards worth<br />getting excited about.</h1>
          <p className="hero-text">
            Enter exciting giveaways with your VELOOP balance and get a chance to win.
          </p>
          <a href="#giveaways" className="cta">Explore Giveaways ↓</a>
        </section>

        <section id="giveaways" className="section">
          <div className="section-title">
            <div>
              <p className="eyebrow">GIVEAWAYS</p>
              <h2>Choose your reward</h2>
            </div>
            <span className="badge">Active & Upcoming</span>
          </div>

          <div className="grid">
            {giveaways.map((item) => (
              <article className="card" key={item.id}>
                <div className="prize">{item.emoji}</div>
                <div className="card-body">
                  <div className="row"><span className="status">{item.status}</span><span>{item.ends}</span></div>
                  <h3>{item.name}</h3>
                  <p>{item.winners} winner{item.winners > 1 ? "s" : ""} • Limited entries</p>
                  <div className="card-footer">
                    <strong>{item.fee} <small>VEs</small></strong>
                    <button onClick={() => { setSelected(item); setJoined(false); }}>View Giveaway</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>© 2026 VELOOP Rewards Giveaway • Demo project</footer>

      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)}>×</button>
            <div className="modal-prize">{selected.emoji}</div>
            <p className="eyebrow">{selected.status}</p>
            <h2>{selected.name}</h2>
            <p>Join this giveaway for a chance to win. The entry fee is deducted from your wallet after confirmation.</p>
            <div className="details">
              <span>Entry fee <b>{selected.fee} VEs</b></span>
              <span>Winners <b>{selected.winners}</b></span>
              <span>Ends in <b>{selected.ends}</b></span>
            </div>
            {joined ? (
              <div className="success">✓ You have joined this giveaway.</div>
            ) : (
              <button className="join" onClick={() => setJoined(true)}>Join Giveaway — {selected.fee} VEs</button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
