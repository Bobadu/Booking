import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navigation from './components/Navigation/Navigation';
import MainContent from './components/Layout/MainContent';
import Footer from './components/Footer/Footer';
import './styles/design-system.css';
import './styles/main.css';

const App: React.FC = () => {
  return (
    <Router>
      <div className="app">
        <Navigation />
        <MainContent />
        <Footer />
      </div>
    </Router>
  );
};

export default App;
