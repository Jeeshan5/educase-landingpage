import React, { useState } from 'react';

const RegisterScreen = ({ onRegister, onBack }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: true
  });

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'radio' ? value === 'true' : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onRegister(formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-5">
      <div className="bg-white bg-opacity-95 backdrop-blur-lg rounded-3xl p-10 max-w-md w-full shadow-2xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 leading-tight">
          Create your<br />
          PopX account
        </h1>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="fullName" className="block text-sm font-medium text-purple-700">
              Full Name*
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="Marry Doe"
              value={formData.fullName}
              onChange={handleInputChange}
              className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl text-base transition-all duration-300 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 placeholder-gray-400"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-purple-700">
              Phone number*
            </label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              placeholder="Marry Doe"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl text-base transition-all duration-300 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 placeholder-gray-400"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-purple-700">
              Email address*
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Marry Doe"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl text-base transition-all duration-300 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 placeholder-gray-400"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-purple-700">
              Password*
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Marry Doe"
              value={formData.password}
              onChange={handleInputChange}
              className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl text-base transition-all duration-300 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 placeholder-gray-400"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="companyName" className="block text-sm font-medium text-purple-700">
              Company name
            </label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              placeholder="Marry Doe"
              value={formData.companyName}
              onChange={handleInputChange}
              className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl text-base transition-all duration-300 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 placeholder-gray-400"
            />
          </div>
          
          <div className="space-y-3 pt-2">
            <label className="block text-sm font-medium text-gray-700">
              Are you an Agency?*
            </label>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="isAgency"
                  value="true"
                  checked={formData.isAgency === true}
                  onChange={handleInputChange}
                  className="hidden"
                />
                <div className="w-5 h-5 border-2 border-purple-600 rounded-full flex items-center justify-center">
                  {formData.isAgency === true && (
                    <div className="w-2.5 h-2.5 bg-purple-600 rounded-full"></div>
                  )}
                </div>
                <span className="text-base text-gray-700">Yes</span>
              </label>
              
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="isAgency"
                  value="false"
                  checked={formData.isAgency === false}
                  onChange={handleInputChange}
                  className="hidden"
                />
                <div className="w-5 h-5 border-2 border-purple-600 rounded-full flex items-center justify-center">
                  {formData.isAgency === false && (
                    <div className="w-2.5 h-2.5 bg-purple-600 rounded-full"></div>
                  )}
                </div>
                <span className="text-base text-gray-700">No</span>
              </label>
            </div>
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold text-lg mt-8 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-xl"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterScreen;
