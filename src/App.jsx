import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './Navigation';
import HomePage from './HomePage';
import TrackingPage from './TrackingPage';
import SignInPage from './SignInPage';

function App() {
  return (
    <Router>
      <div style={appStyle}>
        <Navigation />
        <Routes>
          {/* Default Home Page */}
          <Route path="/" element={<HomePage />} />
          <Route path="/tracking" element={<TrackingPage />} />
          <Route path="/signin" element={<SignInPage />} />
        </Routes>
      </div>
    </Router>
  );
}

const appStyle = {
  fontFamily: "'Roboto', sans-serif",
  backgroundColor: '#f4f4f9',
  color: '#333',
  minHeight: '100vh',
};

export default App;
