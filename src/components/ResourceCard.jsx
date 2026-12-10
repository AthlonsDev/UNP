import { generateSvgBackground } from '../utils/svgPatterns.js'
// import { updateUserScore } from '../services/api.js'
import { getResources, manageResource } from '../services/api.js'
import React from 'react'
import { useState, useEffect, useRef } from 'react'
import { int, set } from 'zod'
import Summary from './Summary.jsx'

const icons = {
  'Tool': '🔧',
  'Guidance': '📖',
  'Programme': '🚀',
  'Platform': '🌐',
  'Upvote': '👍',
  'Downvote': '👎',
  'Success: ': '✅',
  'Warning: ': '⚠️',
  'Error: ': '❌',
  'Account': '👤',
  'email': '📧',
}

export default function ResourceCard({ resource, index, AISource }) {
  const [isFeatured, setIsFeatured] = useState(false);
  const patternUrl = generateSvgBackground(resource.category)
  const icon = icons[resource.category] || '⭐'
  const [score, setScore] = useState(0);
  const [hasVoted, setHasVoted] = useState(0); // set id of voted resource
  const [voteType, setVoteType] = useState(null); // 'upvote', 'downvote', or null
  const [isVoting, setIsVoting] = useState(false);
  const isVotingRef = useRef(false);
  const [isReported, setIsReported] = useState(false); // 'reported' or null
  const [flagged, setFlagged] = useState(false); // 'flagged' or null

  
  
  useEffect(() => {
    if (resource.featured === true || resource.featured === 'featured') {
      setIsFeatured(true);
      // console.log("Featured resource:", resource.name);
    } else {
      setIsFeatured(false);
      // console.log("Regular resource:", resource.name);
    }
    if (resource.link_reported > 0) {
      setFlagged(true);
    }
    setScore(Number(resource.evaluation.user_score));

  }, [resource]);

  const handleVote = async (direction) => {
    if (isVotingRef.current) return;

    isVotingRef.current = true;
    setIsVoting(true);
    const isCancelling = voteType === direction;
    const action = isCancelling
      ? direction === 'upvote' ? 'downvote' : 'upvote'
      : direction;

    try {
      const response = await manageResource(resource.id, action);
      if (!response.success) return;

      setScore(currentScore => Number(currentScore) + (action === 'upvote' ? 1 : -1));
      setHasVoted(resource.id);
      setVoteType(isCancelling ? null : direction);
      console.log(`${isCancelling ? 'Cancelled' : 'Submitted'} ${direction}:`, resource.id);
      await getResources();
    } catch (error) {
      console.error(`Failed to update vote for resource ${resource.id}:`, error);
    } finally {
      isVotingRef.current = false;
      setIsVoting(false);
    }
  }

  const upvote = () => handleVote('upvote');
  const downvote = () => handleVote('downvote');

  const handleReport = async (id) => {
    const res = await manageResource(id, 'report');
    alert('Thank you for reporting. We will review the link shortly.');
    console.log("Reported resource:", id);
    setIsReported(true);
    setFlagged(true);
    // Refresh page data
    await getResources();

    
  }

  return (

    <div 
      className="resource-card card-component card-enter"
      style={{ animationDelay: `${index * 50}ms` }}
    >

      <div 
        className="card-bg-pattern" 
        style={{ backgroundImage: `url('${patternUrl}')`}}
      />

      <div>
        <Summary link={resource.link} source={AISource} />
      </div>
      
      <div className="p-6 flex flex-col h-full*2 relative">
        <div>
          <button className={`absolute top-0 left-2 p-2 inline-block text-center text-xs py-2 hover:text-red-500 ${isReported ? 'text-red-500 font-bold' : ''} hover:bg-opacity-50 rounded-md hover:cursor-pointer`}
            onClick={() => handleReport(resource.id)}>
            {icons['email']} {isReported ? 'Reported' : 'Report Broken Link'}

          </button>
          <div className='hover:cursor-default'>
            {flagged && ` ${icons['Warning: ']}`}
          </div>
        </div>

        <div>
        </div>
            
        {isFeatured && (
          <div 
            className="absolute top-0 right-0 text-white font-bold text-xs py-1 px-3 rounded-tr-xl rounded-bl-xl"
            style={{ backgroundColor: 'var(--dark-green-badge)' }}
          >

            🏆 Featured
            <button className={`absolute top-7 right-0 inline-block text-center font-bold text-white py-2 px-4 rounded-md hover:bg-opacity-80 transition-transform transform hover:scale-105 hover:cursor-pointer ${voteType === 'upvote' ? 'bg-green-600' : ''}`}
              onClick={upvote}
              disabled={isVoting}>
              {icons['Upvote']}
            </button>

            <button className={`absolute top-7 right-12 inline-block text-center font-bold text-white py-2 px-4 rounded-md hover:bg-opacity-80 transition-transform transform hover:scale-105 hover:cursor-pointer ${voteType === 'downvote' ? 'bg-red-600' : ''}`}
              onClick={downvote}
              disabled={isVoting}>
              {icons['Downvote']}
            </button>
          <p className='absolute top-15 right-4 text-black font-bold text-xs py-1 px-3 rounded-tr-xl rounded-bl-xl'>
            Score: {score}
          </p>
          </div>          
          
        )}

        {isFeatured || (
          <div>
            <button className={`absolute top-0 right-0 inline-block text-center font-bold text-white py-2 px-4 rounded-md hover:bg-opacity-80 transition-transform transform hover:scale-105 hover:cursor-pointer ${voteType === 'upvote' ? 'bg-green-600': ''}`}
              onClick={upvote}
              disabled={isVoting}>
              {icons['Upvote']}
            </button>
            <button className={`absolute top-0 right-12 inline-block text-center font-bold text-white py-2 px-4 rounded-md hover:bg-opacity-80 transition-transform transform hover:scale-105 hover:cursor-pointer ${voteType === 'downvote' ? 'bg-red-600': ''}`}
              onClick={downvote}
              disabled={isVoting}>
              {icons['Downvote']}
            </button>
            <p className='absolute top-10 right-4 text-black font-bold text-xs py-1 px-3 rounded-tr-xl rounded-bl-xl'>
              User Score: {score}
            </p>
          </div>
        )}

        <h4 
          className="text-xl font-bold pr-16"
          style={{ color: 'var(--primary-accent)' }}
        >
          {`${icon} ${resource.name}`}
        </h4>

        
        <div className="my-2">
          <span className="text-sm font-semibold">{resource.category}</span>
          <span className="text-sm text-gray-500"> / {resource.subcategory}</span>
        </div>
        
        <p 
          className="text-gray-600 text-sm mt-2 flex-grow"
        >
          {resource.description}
        </p>
        
        <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-500">
          {/* <p><strong>For:</strong> {resource.summaryBullets.for}</p>
          <p><strong>Outcome:</strong> {resource.summaryBullets.outcome}</p> */}
        </div>
        
        <div className="mt-auto pt-6">
          <a 
            href={resource.link}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-block text-center font-bold text-white py-2 px-4 rounded-md hover:bg-opacity-80 transition-transform transform hover:scale-105"
            style={{ backgroundColor: 'var(--accent-orange)' }}
          >
            Access Resource →
          </a>
        </div>
      </div>
    </div>
  )
}