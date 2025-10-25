
import React from 'react';
import { User } from '../types';
import Card from './Card';
import { DEFAULT_AVATAR_URL } from '../services/mockData';

interface ProfileModalProps {
  user: User;
  onClose: () => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ user, onClose }) => {

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in-fast"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <Card
        className="w-full max-w-sm transform transition-all animate-scale-in"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        <div className="p-8 text-center relative">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 transition dark:text-slate-400 dark:hover:bg-slate-700"
            aria-label="Close profile modal"
          >
            <i className="fas fa-times"></i>
          </button>

          <img src={DEFAULT_AVATAR_URL} alt={user.name} className="w-24 h-24 rounded-full object-cover mx-auto mb-4 shadow-lg" />
          
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{user.name}</h2>
          <p className="text-slate-500 dark:text-slate-400">{user.email}</p>
          
          <div className="mt-4 inline-block bg-violet-100 text-violet-800 px-3 py-1 text-sm font-semibold rounded-full dark:bg-violet-500/10 dark:text-violet-300">
            {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
          </div>
        </div>
      </Card>
      <style>{`
        @keyframes fade-in-fast { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in-fast { animation: fade-in-fast 0.2s ease-out forwards; }
        @keyframes scale-in { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        .animate-scale-in { animation: scale-in 0.2s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default ProfileModal;