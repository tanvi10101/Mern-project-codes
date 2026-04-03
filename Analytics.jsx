import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { BarChart3, Users, CheckCircle, Target, BrainCircuit } from 'lucide-react';

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const { data } = await api.get('/analytics');
        setAnalytics(data);
      } catch (err) {
        setError('Failed to fetch analytics data');
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return <div className="text-center py-20 text-red-500">{error}</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate flex items-center">
          <BarChart3 className="mr-3 h-8 w-8 text-indigo-600" />
          Platform Analytics
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Insights drawn from all interview experiences shared on Candidate Experience Tracker.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <div className="bg-white overflow-hidden shadow-sm rounded-lg border border-gray-100 p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-indigo-100 rounded-md p-3">
              <Users className="h-6 w-6 text-indigo-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Total Experiences</dt>
                <dd className="text-3xl font-bold text-gray-900">{analytics?.totalExperiences}</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-sm rounded-lg border border-gray-100 p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-green-100 rounded-md p-3">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Candidates Selected</dt>
                <dd className="text-3xl font-bold text-gray-900">{analytics?.selectedCount}</dd>
              </dl>
            </div>
          </div>
        </div>
        
        <div className="bg-white overflow-hidden shadow-sm rounded-lg border border-gray-100 p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-red-100 rounded-md p-3">
              <Target className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Candidates Rejected</dt>
                <dd className="text-3xl font-bold text-gray-900">{analytics?.rejectedCount}</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-sm rounded-lg border border-gray-100 p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-yellow-100 rounded-md p-3">
              <BrainCircuit className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Most Common Category</dt>
                <dd className="text-xl font-bold text-gray-900">{analytics?.commonCategory}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white shadow-sm rounded-lg border border-gray-100 p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Insights Summary</h3>
        <div className="prose max-w-none text-gray-600">
          <p>
            Out of <strong>{analytics?.totalExperiences}</strong> total interview experiences tracked, there have been{' '}
            <strong>{analytics?.selectedCount}</strong> selections and <strong>{analytics?.rejectedCount}</strong> rejections.
          </p>
          <p>
            The success rate on the platform is roughly{' '}
            <strong className="text-indigo-600">
              {analytics?.totalExperiences > 0 
                ? Math.round((analytics?.selectedCount / analytics?.totalExperiences) * 100) 
                : 0}%
            </strong>.
          </p>
          <p>
            The most frequently asked question category is <strong>{analytics?.commonCategory}</strong>, 
            and the most prevalent difficulty reported is <strong>{analytics?.commonDifficulty}</strong>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
