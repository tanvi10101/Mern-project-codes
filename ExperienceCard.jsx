import React from 'react';

const ExperienceCard = ({ experience }) => {
  const isSelected = experience.finalOutcome === 'Selected';
  
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition duration-300 border border-gray-100 flex flex-col h-full">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">{experience.companyName}</h3>
            <p className="text-gray-600 font-medium">{experience.role}</p>
          </div>
          <span className={`px-3 py-1 text-xs font-semibold rounded-full ${isSelected ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {experience.finalOutcome}
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
          <div>
            <span className="text-gray-500 block text-xs uppercase tracking-wider">Difficulty</span>
            <span className={`font-medium ${experience.difficultyLevel === 'Hard' ? 'text-red-600' : experience.difficultyLevel === 'Medium' ? 'text-yellow-600' : 'text-green-600'}`}>
              {experience.difficultyLevel}
            </span>
          </div>
          <div>
            <span className="text-gray-500 block text-xs uppercase tracking-wider">Rounds</span>
            <span className="font-medium text-gray-900">{experience.numberOfRounds}</span>
          </div>
          <div className="col-span-2">
            <span className="text-gray-500 block text-xs uppercase tracking-wider">Categories</span>
            <div className="flex flex-wrap gap-2 mt-1">
              {experience.questionCategories.map((cat, idx) => (
                <span key={idx} className="bg-indigo-50 text-indigo-700 border border-indigo-100 px-2 py-0.5 rounded text-xs">
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        <div>
          <span className="text-gray-500 block text-xs uppercase tracking-wider mb-2">Questions Asked</span>
          <p className="text-gray-700 text-sm whitespace-pre-wrap bg-gray-50 p-3 rounded border border-gray-100 line-clamp-4">
            {experience.questionsAsked}
          </p>
        </div>
      </div>
      
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 text-xs text-gray-500 flex justify-between">
        <span>By {experience.createdBy?.name || 'Anonymous'}</span>
        <span>{new Date(experience.interviewDate).toLocaleDateString()}</span>
      </div>
    </div>
  );
};

export default ExperienceCard;
