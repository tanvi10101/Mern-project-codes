import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ExperienceCard from '../components/ExperienceCard';
import api from '../services/api';
import { Briefcase, Users, Star } from 'lucide-react';

const Home = () => {
  const [recentExperiences, setRecentExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const { data } = await api.get('/experience/all');
        setRecentExperiences(data.slice(0, 3)); // Get top 3
      } catch (err) {
        setError('Failed to fetch recent experiences');
      } finally {
        setLoading(false);
      }
    };

    fetchExperiences();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-indigo-700 text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Ace Your Next Interview
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-xl text-indigo-100">
            Read real interview experiences from candidates across top companies. Learn from their journey, prepare better, and land your dream job.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link to="/experiences" className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-indigo-700 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10 transition">
              Browse Experiences
            </Link>
            <Link to="/add-experience" className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-500 hover:bg-indigo-600 md:py-4 md:text-lg md:px-10 transition">
              Share Yours
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="mx-auto h-12 w-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                <Briefcase className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Real Interviews</h3>
              <p className="text-gray-600">Authentic interview rounds and questions detailed by candidates who actually sat for the roles.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="mx-auto h-12 w-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                <Star className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Company Specific</h3>
              <p className="text-gray-600">Filter experiences by company, difficulty, and outcome to focus your preparation.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="mx-auto h-12 w-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Community Driven</h3>
              <p className="text-gray-600">Help the next batch of candidates by sharing your success stories and failures alike.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Experiences Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Recent Experiences</h2>
          <Link to="/experiences" className="text-indigo-600 hover:text-indigo-800 font-medium font-semibold flex items-center">
            View all &rarr;
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-10">Loading experiences...</div>
        ) : error ? (
          <div className="text-red-500 py-10 text-center">{error}</div>
        ) : recentExperiences.length === 0 ? (
          <div className="text-center py-10 text-gray-500 bg-white rounded-lg border border-gray-100 p-8 shadow-sm">
            No experiences shared yet. Be the first!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentExperiences.map(exp => (
              <ExperienceCard key={exp._id} experience={exp} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
