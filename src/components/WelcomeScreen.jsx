import React from 'react';

const WelcomeScreen = ({ onCreateAccount, onLogin }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-5">
      {/* Exit Hint */}
      <div className="absolute top-5 right-5 bg-black bg-opacity-70 text-white px-3 py-2 rounded-lg text-sm flex items-center gap-2">
        <span>To exit full screen, press and hold</span>
        <kbd className="bg-gray-800 px-2 py-1 rounded text-xs font-mono">Esc</kbd>
      </div>
      
      {/* Main Content */}
      <div className="bg-white bg-opacity-95 backdrop-blur-lg rounded-3xl p-12 text-center max-w-md w-full shadow-2xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to PopX</h1>
        <p className="text-gray-600 text-lg mb-10 leading-relaxed">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>
        
        <div className="space-y-4">
          <button 
            onClick={onCreateAccount}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-xl"
          >
            Create Account
          </button>
          
          <button 
            onClick={onLogin}
            className="w-full bg-purple-100 text-purple-700 py-4 px-6 rounded-xl font-semibold text-lg border-2 border-purple-200 transition-all duration-300 hover:bg-purple-200"
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
