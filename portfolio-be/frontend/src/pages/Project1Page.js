import React, { useState } from 'react';
import img1_1 from '../media/img1-1.png';
import img1_2 from '../media/img1-2.png';

const technologies = ['React.js', 'Python', 'FastAPI', 'OpenAI API', 'Vector databases', 'Docker', 'Cloud infrastructure'];
const features = ['Document upload & processing', 'Natural language querying', 'Context-aware responses', 'Interactive chat interface', 'Secure data handling', 'Performance monitoring'];
const screenshots = [
  { src: img1_2, alt: 'Application interface' },
  { src: img1_1, alt: 'Query results' },
];

const Project1Page = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);
  const [imageAlt, setImageAlt] = useState('');

  const openModal = (imageSrc, alt) => {
    setCurrentImage(imageSrc);
    setImageAlt(alt);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setCurrentImage(null);
    setImageAlt('');
  };

  return (
    <div className="page-shell">
      <div className="page-shell__content section-stack">
        <section className="section-card center-text">
          <div className="eyebrow">Featured project</div>
          <h1 className="page-title">RAG AI application for Penn National Insurance</h1>
          <p className="page-copy" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
            AI solution for processing and understanding large amounts of documentation.
          </p>
        </section>

        <section className="section-card">
          <h2 className="section-title">Overview</h2>
          <p className="page-copy">
            This site is a demo sent to Penn National Insurance after some of their staff noted that reading through their documentation was consuming more time than they could spare. I made this to show how I could help their company as a contract software engineer. Negotiation is currently under way.
          </p>
          <p className="page-copy" style={{ marginBottom: 0 }}>
            Check it out:{' '}
            <a className="subtle-link" href="http://penn-demo.team-stingray.com" target="_blank" rel="noopener noreferrer">
              penn-demo.team-stingray.com
            </a>
          </p>
        </section>

        <div className="two-column-grid">
          <section className="section-card">
            <h2 className="section-title">Technology used</h2>
            <ul className="bullet-list">
              {technologies.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="section-card">
            <h2 className="section-title">Features</h2>
            <ul className="bullet-list">
              {features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="section-card">
          <h2 className="section-title">Screenshots</h2>
          <div className="image-grid">
            {screenshots.map((shot) => (
              <div key={shot.alt} className="image-card">
                <img
                  src={shot.src}
                  alt={shot.alt}
                  className="image-thumb"
                  onClick={() => openModal(shot.src, shot.alt)}
                />
                <p className="caption">{shot.alt}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section-card">
          <h2 className="section-title">Outcome</h2>
          <p className="page-copy" style={{ marginBottom: 0 }}>
            This application served as a successful demo to show how I could help Penn National solve real problems.
          </p>
        </section>

      </div>

      {modalOpen && (
        <div className="modal-backdrop" onClick={closeModal}>
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" onClick={closeModal} aria-label="Close image preview">
              &times;
            </button>
            <img src={currentImage} alt={imageAlt} className="modal-image" />
            <p className="caption">{imageAlt}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Project1Page;
