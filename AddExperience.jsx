import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const AddExperience = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    role: '',
    numberOfRounds: 1,
    difficultyLevel: 'Medium',
    questionCategories: [],
    questionsAsked: '',
    finalOutcome: 'Selected',
    interviewDate: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const categoriesList = ['DSA', 'System Design', 'HR', 'Behavioral', 'Core Subjects', 'Project Discussion', 'Live Coding'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCategoryToggle = (category) => {
    const updatedCategories = formData.questionCategories.includes(category)
      ? formData.questionCategories.filter(c => c !== category)
      : [...formData.questionCategories, category];
    
    setFormData({ ...formData, questionCategories: updatedCategories });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (formData.questionCategories.length === 0) {
      setError('Please select at least one question category');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      await api.post('/experience/add', {
        ...formData,
        numberOfRounds: Number(formData.numberOfRounds)
      });
      navigate('/experiences');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit experience');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="bg-white shadow-sm overflow-hidden sm:rounded-lg border border-gray-200">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200 bg-gray-50">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Share Interview Experience</h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Help others by sharing the details of your interview.
          </p>
        </div>
        
        <div className="px-4 py-5 sm:p-6">
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}
          
          <form onSubmit={submitHandler} className="space-y-6">
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
              <div>
                <label htmlFor="companyName" className="block text-sm font-medium text-gray-700">Company Name</label>
                <input
                  type="text"
                  name="companyName"
                  id="companyName"
                  required
                  value={formData.companyName}
                  onChange={handleChange}
                  className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md py-2 px-3 border"
                />
              </div>

              <div>
                <label htmlFor="role" className="block text-sm font-medium text-gray-700">Role Applied For</label>
                <input
                  type="text"
                  name="role"
                  id="role"
                  required
                  value={formData.role}
                  onChange={handleChange}
                  className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md py-2 px-3 border"
                />
              </div>

              <div>
                <label htmlFor="numberOfRounds" className="block text-sm font-medium text-gray-700">Number of Rounds</label>
                <input
                  type="number"
                  name="numberOfRounds"
                  id="numberOfRounds"
                  min="1"
                  max="10"
                  required
                  value={formData.numberOfRounds}
                  onChange={handleChange}
                  className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md py-2 px-3 border"
                />
              </div>

              <div>
                <label htmlFor="interviewDate" className="block text-sm font-medium text-gray-700">Interview Date</label>
                <input
                  type="date"
                  name="interviewDate"
                  id="interviewDate"
                  required
                  value={formData.interviewDate}
                  onChange={handleChange}
                  className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md py-2 px-3 border"
                />
              </div>

              <div>
                <label htmlFor="difficultyLevel" className="block text-sm font-medium text-gray-700">Difficulty Level</label>
                <select
                  id="difficultyLevel"
                  name="difficultyLevel"
                  value={formData.difficultyLevel}
                  onChange={handleChange}
                  className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>

              <div>
                <label htmlFor="finalOutcome" className="block text-sm font-medium text-gray-700">Final Outcome</label>
                <select
                  id="finalOutcome"
                  name="finalOutcome"
                  value={formData.finalOutcome}
                  onChange={handleChange}
                  className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                >
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Question Categories</label>
              <div className="flex flex-wrap gap-2">
                {categoriesList.map(category => (
                  <button
                    type="button"
                    key={category}
                    onClick={() => handleCategoryToggle(category)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      formData.questionCategories.includes(category)
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="questionsAsked" className="block text-sm font-medium text-gray-700">
                Questions Asked & Detailed Experience
              </label>
              <div className="mt-1">
                <textarea
                  id="questionsAsked"
                  name="questionsAsked"
                  rows={6}
                  required
                  value={formData.questionsAsked}
                  onChange={handleChange}
                  className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border border-gray-300 rounded-md p-3"
                  placeholder="Describe the rounds, specific questions asked, your approach, etc..."
                />
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 mr-3"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className={`inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Submitting...' : 'Submit Experience'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddExperience;
