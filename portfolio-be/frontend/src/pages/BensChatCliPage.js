import React from 'react';
import demoGif from '../media/bens-chat.gif';

const BensChatCliPage = () => {
  return (
    <div className="page-shell">
      <div className="page-shell__content section-stack">
        {/* Header/Title Panel */}
        <section className="section-card center-text">
          <div className="eyebrow">Terminal Cargo Package</div>
          <h1 className="page-title">bens-chat-cli</h1>
          <p className="page-copy" style={{ marginLeft: 'auto', marginRight: 'auto', maxWidth: '700px' }}>
            A fast, lightweight Command Line Interface (CLI) for receiving and sending messages from the Ben's Chat parent project without opening a web browser.
          </p>
          <div className="cta-row" style={{ justifyContent: 'center' }}>
            <a
              className="button-link"
              href="https://crates.io/crates/bens-chat-cli"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on Crates.io
            </a>
            <a
              className="button-link button-link--secondary"
              href="/bens-chat-cli.exe"
              download
            >
              Download .exe (Windows)
            </a>
          </div>
        </section>

        {/* Two Column Section for Quick Start & Installation */}
        <div className="two-column-grid">
          <section className="section-card">
            <h2 className="section-title">Installation</h2>
            <p className="page-copy">
              Install the CLI globally on your system using Rust's package manager, Cargo:
            </p>
            <div className="terminal-line" style={{ display: 'flex', width: '100%', boxSizing: 'border-box' }}>
              <span style={{ color: 'var(--accent)', marginRight: '0.5rem' }}>$</span>
              <span>cargo install bens-chat-cli</span>
            </div>
            <p className="page-copy" style={{ marginTop: '1.5rem', fontSize: '0.95rem' }}>
              <strong>Alternative:</strong> A standalone executable <code>bens-chat-cli.exe</code> is also provided for Windows environments. You can download it directly using the button above.
            </p>
          </section>

          <section className="section-card">
            <h2 className="section-title">Quick Start</h2>
            <p className="page-copy">Run the application from your terminal:</p>
            <div className="terminal-line" style={{ display: 'flex', width: '100%', marginBottom: '1.5rem' }}>
              <span style={{ color: 'var(--accent)', marginRight: '0.5rem' }}>$</span>
              <span>bens-chat-cli</span>
            </div>
            <ul className="bullet-list">
              <li>Type the name of the chat you want to enter, or use <strong>"n"</strong> to create a new chat room.</li>
              <li>Type your message and hit <strong>Enter</strong> to send.</li>
              <li>Use <strong>/exit</strong> to leave the current room and return to the chat list.</li>
              <li>Use <strong>/update</strong> to manually refresh messages if necessary.</li>
            </ul>
          </section>
        </div>

        {/* Demo Section */}
        <section className="section-card">
          <h2 className="section-title">Demo & Usage</h2>
          <p className="page-copy">
            Watch the CLI in action: navigating chats, creating new rooms, sending real-time messages, and exiting back to the main menu.
          </p>
          <div className="image-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '1.5rem', background: '#020617', border: '1px solid var(--border)' }}>
            <img
              src={demoGif}
              alt="bens-chat-cli terminal demo"
              style={{ width: '100%', maxWidth: '800px', borderRadius: '12px', boxShadow: '0 12px 24px rgba(0,0,0,0.5)' }}
            />
            <p className="caption">Ben's Chat CLI Live Terminal Demo</p>
          </div>
        </section>

        {/* Architecture & License */}
        <div className="two-column-grid">
          <section className="section-card">
            <h2 className="section-title">Architecture</h2>
            <p className="page-copy">
              This terminal client is represented as a formal <strong>Finite State Automaton (FSA)</strong> written in Rust.
            </p>
            <p className="page-copy">
              The primary <code>Window</code> struct manages the current active application state, while the central <code>transition</code> method handles reliable state progression. Specific user-input and networking handlers run predictably depending on active state changes.
            </p>
          </section>

          <section className="section-card">
            <h2 className="section-title">Open Source & License</h2>
            <p className="page-copy">
              Contributions, bug reports, and pull requests are highly welcome. For major architectural changes, please open an issue first on the repository to discuss your suggestions.
            </p>
            <div className="status-bar" style={{ marginTop: '1.5rem', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>License: <strong>Apache-2.0</strong></span>
              <span>Status: <strong>Stable / Active</strong></span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default BensChatCliPage;
