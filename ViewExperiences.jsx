import React, { useState, useEffect } from 'react';
import ExperienceCard from '../components/ExperienceCard';
import SearchBar from '../components/SearchBar';
import api from '../services/api';
import { Filter } from 'lucide-react';

const ViewExperiences = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('');
  const [outcomeFilter, setOutcomeFilter] = useState('');

  useEffect(() => {
    fetchExperiences();
  }, [difficultyFilter, outcomeFilter]);

  // Debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchExperiences();
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const fetchExperiences = async () => {
    setLoading(true);
    try {
      let queryUrl = '/experience/filter?';
      if (difficultyFilter) queryUrl += `difficulty=${difficultyFilter}&`;
      if (outcomeFilter) queryUrl += `outcome=${outcomeFilter}&`;
      if (searchTerm) queryUrl += `company=${searchTerm}`;

      const { data } = await api.get(queryUrl);
      setExperiences(data);
    } catch (err) {
      setError('Failed to fetch experiences');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="md:flex md:items-center md:justify-between mb-8">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Interview Experiences
          </h2>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-8">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-grow w-full">
            <SearchBar value={searchTerm} onSearch={setSearchTerm} />
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="flex items-center text-gray-500">
              <Filter className="h-5 w-5 mr-2" />
              <span className="text-sm font-medium mr-2">Filters:</span>
            </div>
            
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border text-gray-700"
            >
              <option value="">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            <select
              value={outcomeFilter}
              onChange={(e) => setOutcomeFilter(e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border text-gray-700"
            >
              <option value="">All Outcomes</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      ) : error ? (
        <div className="text-red-500 text-center py-10 bg-white border border-red-100 rounded-lg">{error}</div>
      ) : experiences.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-lg border border-gray-200">
          <Filter className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No experiences found</h3>
          <p className="mt-1 text-sm text-gray-500">Try adjusting your filters or search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map(exp => (
            <ExperienceCard key={exp._id} experience={exp} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewExperiences;
