import React from 'react';

const Experiance = () => {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(circle, #0a0a0a 0%, #000000 100%)',
      color: '#00ff00',
      fontFamily: "'Courier New', monospace",
      padding: '40px 20px',
      boxSizing: 'border-box',
      width: '100%',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Grid background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
          linear-gradient(rgba(0, 255, 0, 0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 255, 0, 0.05) 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px',
        zIndex: 0
      }}></div>

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          marginBottom: '20px',
          fontWeight: 'bold',
          color: '#00ff00',
          textShadow: '0 0 10px rgba(0, 255, 0, 0.7)',
          letterSpacing: '2px',
          textAlign: 'center'
        }}>
          WORK EXPERIENCE & PROJECTS
        </h1>

        <section style={{
          marginBottom: '40px',
          backgroundColor: 'rgba(0, 15, 0, 0.7)',
          padding: '30px',
          border: '1px solid rgba(0, 255, 0, 0.3)',
          boxShadow: '0 0 15px rgba(0, 255, 0, 0.2)'
        }}>
          <h2 style={{
            fontSize: '1.8rem',
            marginBottom: '20px',
            color: '#00ff00',
            borderBottom: '1px solid #00aa00',
            paddingBottom: '10px'
          }}>
            WORK EXPERIENCE
          </h2>

          <div style={{ marginBottom: '30px' }}>
            <h3 style={{
              fontSize: '1.4rem',
              marginBottom: '10px',
              color: '#00cc00'
            }}>
              Qubit - Co-founder & Lead Engineer
            </h3>
            <p style={{ color: '#00aa00', marginBottom: '10px' }}>May 2025 - Sep 2025 | Remote</p>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              color: '#00cc00'
            }}>
              <li style={{ marginBottom: '8px' }}>• Spearheaded the technical vision and full-stack development of the initial product MVP from ideation to launch.</li>
              <li style={{ marginBottom: '8px' }}>• Architected and deployed a highly scalable Python-based backend API and managed the infrastructure lifecycle using Docker and cloud services.</li>
              <li>• Managed product roadmap, set development priorities, and collaborated with co-founders on key strategic business decisions.</li>
            </ul>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <h3 style={{
              fontSize: '1.4rem',
              marginBottom: '10px',
              color: '#00cc00'
            }}>
              Kaedim - Full Stack Software Engineer
            </h3>
            <p style={{ color: '#00aa00', marginBottom: '10px' }}>Dec 2024 - Mar 2025 | San Francisco, CA</p>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              color: '#00cc00'
            }}>
              <li style={{ marginBottom: '8px' }}>• Developed end-to-end features in customer-facing and artist applications using MySQL, React.js, and Node.js.</li>
            </ul>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <h3 style={{
              fontSize: '1.4rem',
              marginBottom: '10px',
              color: '#00cc00'
            }}>
              PathAI - Software Engineer Intern
            </h3>
            <p style={{ color: '#00aa00', marginBottom: '10px' }}>Jan 2023 - Feb 2023 | Remote</p>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              color: '#00cc00'
            }}>
              <li style={{ marginBottom: '8px' }}>• Built performance dashboards for ML models using Plotly and Dash during a micro internship.</li>
            </ul>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <h3 style={{
              fontSize: '1.4rem',
              marginBottom: '10px',
              color: '#00cc00'
            }}>
              Juniata College, Huntingdon PA - Statistical Consultant
            </h3>
            <p style={{ color: '#00aa00', marginBottom: '10px' }}>August 2021 - December 2021</p>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              color: '#00cc00'
            }}>
              <li style={{ marginBottom: '8px' }}>• Displayed strong communication skills while working on a class team project supporting the research of Kathryn M. Westcott, PhD, Psychology.</li>
            </ul>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <h3 style={{
              fontSize: '1.4rem',
              marginBottom: '10px',
              color: '#00cc00'
            }}>
              Open Farms - Software Engineer Intern
            </h3>
            <p style={{ color: '#00aa00', marginBottom: '10px' }}>May 2021 - Aug 2021 | Remote</p>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              color: '#00cc00'
            }}>
              <li style={{ marginBottom: '8px' }}>• Tested Arduino/esp8266 boards for autonomous farm equipment applications.</li>
            </ul>
          </div>
        </section>

        <section style={{
          backgroundColor: 'rgba(0, 15, 0, 0.7)',
          padding: '30px',
          border: '1px solid rgba(0, 255, 0, 0.3)',
          boxShadow: '0 0 15px rgba(0, 255, 0, 0.2)'
        }}>
          <h2 style={{
            fontSize: '1.8rem',
            marginBottom: '20px',
            color: '#00ff00',
            borderBottom: '1px solid #00aa00',
            paddingBottom: '10px'
          }}>
            PROJECTS
          </h2>

          <div style={{ marginBottom: '30px' }}>
            <h3 style={{
              fontSize: '1.4rem',
              marginBottom: '10px',
              color: '#00cc00'
            }}>
              Stingray - CEO
            </h3>
            <p style={{ color: '#00aa00', marginBottom: '10px' }}>May 2024 - Dec 2024</p>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              color: '#00cc00'
            }}>
              <li style={{ marginBottom: '8px' }}>• Implemented Proxmox and basic Kubernetes deployments on bare metal servers for seamless AI application deployment.</li>
            </ul>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <h3 style={{
              fontSize: '1.4rem',
              marginBottom: '10px',
              color: '#00cc00'
            }}>
              Productivity Pangolin - Solo Engineer
            </h3>
            <p style={{ color: '#00aa00', marginBottom: '10px' }}>Aug 2020 - May 2024</p>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              color: '#00cc00'
            }}>
              <li style={{ marginBottom: '8px' }}>• Created a productivity tracking tool using React, Firebase Firestore, and containerized Google Cloud Functions.</li>
            </ul>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <h3 style={{
              fontSize: '1.4rem',
              marginBottom: '10px',
              color: '#00cc00'
            }}>
              wiki-tui
            </h3>
            <p style={{ color: '#00aa00', marginBottom: '10px' }}>Contributor</p>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              color: '#00cc00'
            }}>
              <li style={{ marginBottom: '8px' }}>• Have made PRs that have been merged into the wiki-tui project that lets users view wikipedia pages from the cli.</li>
              <li style={{ marginBottom: '8px' }}>• Link: <a href="https://github.com/Builditluc/wiki-tui" target="_blank" rel="noopener noreferrer" style={{ color: '#00ff00' }}>https://github.com/Builditluc/wiki-tui</a></li>
              <li style={{ marginBottom: '8px' }}>• Used Rust and ratatui.</li>
            </ul>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <h3 style={{
              fontSize: '1.4rem',
              marginBottom: '10px',
              color: '#00cc00'
            }}>
              Penn National Insurance Assistant
            </h3>
            <p style={{ color: '#00aa00', marginBottom: '10px' }}>AI Developer</p>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              color: '#00cc00'
            }}>
              <li style={{ marginBottom: '8px' }}>• Made an AI RAG application to help users of Penn National Insurance find the information they needed from the penn national website.</li>
              <li style={{ marginBottom: '8px' }}>• Used Langchain, and Chroma DB to embed and chunk the text scraped from the website.</li>
              <li style={{ marginBottom: '8px' }}>• Responded to user feedback when adding links to the exact page information was pulled from.</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Experiance;