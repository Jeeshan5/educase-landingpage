import React, { useState } from 'react';
import { ArrowLeft } from "lucide-react"; // back arrow icon
import WelcomeScreen from './components/WelcomeScreen';
import LoginScreen from './components/LoginScreen';
import RegisterScreen from './components/RegisterScreen';
import AccountSettings from './components/AccountSettings';

function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [user, setUser] = useState(null);
  const [history, setHistory] = useState([]); // track navigation history

  // Navigate to new screen and save current in history
  const navigateTo = (screen) => {
    setHistory((prev) => [...prev, currentScreen]);
    setCurrentScreen(screen);
  };

  // Handle back navigation
  const handleBack = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory((prev) => prev.slice(0, -1));
      setCurrentScreen(prev);
    }
  };

  const handleCreateAccount = () => {
    navigateTo('register');
  };

  const handleLogin = () => {
    navigateTo('login');
  };

  const handleRegister = (formData) => {
    console.log('Registration data:', formData);
    setUser(formData);
    navigateTo('account');
  };

  const handleLoginSubmit = (formData) => {
    console.log('Login data:', formData);
    setUser(formData);
    navigateTo('account');
  };

  return (
    <div className="App relative min-h-screen bg-gray-50">
      {/* Back Button (hidden on welcome screen) */}
      {currentScreen !== 'welcome' && (
  <button
    onClick={handleBack}
    className="fixed top-4 left-4 z-50 flex items-center gap-1 px-3 py-2
               bg-white/90 shadow-lg rounded-full text-gray-700 
               hover:bg-gray-100 hover:scale-105 transition"
  >
    <ArrowLeft size={20} />
    <span className="hidden sm:inline text-sm font-medium">Back</span>
  </button>
)}


      {currentScreen === 'welcome' && (
        <WelcomeScreen
          onCreateAccount={handleCreateAccount}
          onLogin={handleLogin}
        />
      )}

      {currentScreen === 'login' && (
        <LoginScreen
          onLogin={handleLoginSubmit}
          onBack={handleBack}
        />
      )}

      {currentScreen === 'register' && (
        <RegisterScreen
          onRegister={handleRegister}
          onBack={handleBack}
        />
      )}

      {currentScreen === 'account' && (
        <AccountSettings
          user={user}
          onEdit={() => {}}
          onLogout={() => setCurrentScreen('welcome')}
        />
      )}
    </div>
  );
}

export default App;
