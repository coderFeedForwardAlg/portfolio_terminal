import React from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/project1', label: 'Project 1' },
  { to: '/project2', label: 'Project 2' },
  { to: '/experience', label: 'Experience' },
  { to: '/chat', label: 'Chat with AI' },
];

const NavigationBar = ({ theme, toggleTheme }) => {
  const getLinkClass = ({ isActive }) => (
    `site-nav__link${isActive ? ' site-nav__link--active' : ''}`
  );

  return (
    <nav className="site-nav">
      <div className="site-nav__inner">
        <ul className="site-nav__list">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={getLinkClass}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
          <span className="theme-toggle__icon">{theme === 'founder' ? '🚀' : '💼'}</span>
          <span>{theme === 'founder' ? 'Founder Mode' : 'VC Mode'}</span>
        </button>
      </div>
    </nav>
  );
};

export default NavigationBar;
