import React from 'react';

const AccountSettings = ({ user, onEdit, onLogout }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center pt-10 p-5">
      <h1 className="text-2xl font-semibold text-gray-800 text-center mb-8">
        Account Settings
      </h1>
      
      <div className="bg-white bg-opacity-95 backdrop-blur-lg rounded-3xl p-8 max-w-lg w-full shadow-xl">
        <div className="flex items-center gap-5 mb-6">
          <div className="relative">
            <img 
              src={user?.avatar || "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face"} 
              alt={user?.name || "User"}
              className="w-20 h-20 rounded-full object-cover"
            />
            <div className="absolute -bottom-1 -right-1 bg-purple-600 w-7 h-7 rounded-full flex items-center justify-center border-3 border-white">
              <span className="text-white text-sm">👑</span>
            </div>
          </div>
          
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-800 mb-1">
              {user?.name || "Marry Doe"}
            </h2>
            <p className="text-gray-600 text-sm">
              {user?.email || "Marry@Gmail.Com"}
            </p>
          </div>
        </div>
        
        <div className="text-gray-700 text-sm leading-relaxed">
          <p>
            Lorem Ipsum Dolor Sit Amet. Consetur Sadipscing 
            Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut 
            Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;
