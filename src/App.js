import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomeScreen from './screens/HomeScreen';
import ComposeScreen from './screens/ComposeScreen';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import MessageDetailScreen from './screens/MessageDetailScreen';
import AuthGuard from './screens/AuthGuard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/home" element={<AuthGuard><HomeScreen /></AuthGuard>} />
        <Route path="/compose" element={<AuthGuard><ComposeScreen /></AuthGuard>} />
        <Route path="/" element={<LoginScreen />} />
        <Route path="/signup" element={<SignupScreen />} />
        <Route path="/message/:id" element={<AuthGuard><MessageDetailScreen /></AuthGuard>} /> {/* Dynamic route for message details */}
      </Routes>
    </Router>
  );
}

export default App;
