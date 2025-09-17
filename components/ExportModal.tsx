
import React from 'react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  name: string;
  setName: (name: string) => void;
  email: string;
  setEmail: (email: string) => void;
}

const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, onSubmit, name, setName, email, setEmail }) => {
  if (!isOpen) return null;

  const inputClasses = "w-full px-4 py-3 bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-secondary placeholder-gray-400 transition duration-200";

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      aria-modal="true"
      role="dialog"
    >
      <div className="w-full max-w-md bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-700 text-center relative">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2 className="text-3xl font-bold text-white mb-2">Get Your Personal Report</h2>
        <p className="text-gray-300 mb-6">Enter your details to download a copy of your retirement projection.</p>
        
        <form onSubmit={onSubmit} className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className={inputClasses}
            aria-label="Your Name"
          />
          <input
            type="email"
            placeholder="your.email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={inputClasses}
            aria-label="Email Address"
          />
          <button
            type="submit"
            className="w-full bg-brand-secondary text-white font-bold py-3 px-4 rounded-md hover:bg-brand-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-secondary transition duration-300"
          >
            Download Report &rarr;
          </button>
        </form>
      </div>
    </div>
  );
};

export default ExportModal;