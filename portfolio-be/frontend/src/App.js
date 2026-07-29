import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Project1Page from './pages/Project1Page';
import ChatWithAIPage from './pages/ChatWithAIPage';
import Experiance from './pages/Experiance';
import BensChatCliPage from './pages/BensChatCliPage';
import NavigationBar from './components/NavigationBar';
import { ThemeProvider, useTheme } from './context/ThemeContext';

function AppContent() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Router>
      <div className="App">
        <NavigationBar theme={theme} toggleTheme={toggleTheme} />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/project1" element={<Project1Page />} />
            <Route path="/project2" element={<BensChatCliPage />} />
            <Route path="/chat" element={<ChatWithAIPage />} />
            <Route path="/experience" element={<Experiance />} />
            <Route path="/bens-chat-cli" element={<BensChatCliPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
