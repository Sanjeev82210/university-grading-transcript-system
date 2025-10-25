
import React from 'react';
import Card from '../components/Card';

interface HomePageProps {
  onNavigate: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-[calc(100vh-125px)] flex items-center justify-center text-center px-4 animate-fade-in">
       <div className="max-w-4xl">
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight">
          <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
            University Transcript System
          </span>
        </h1>
        <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto dark:text-slate-400">
          A modern platform for managing academic records. Effortlessly view, update, and gain insights from student transcripts.
        </p>
        <div className="mt-8">
          <button
            onClick={onNavigate}
            className="bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white font-semibold py-3 px-8 rounded-lg hover:opacity-90 transition-opacity duration-300 transform hover:scale-105 shadow-lg"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default HomePage;