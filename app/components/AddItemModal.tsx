"use client";

import { useEffect } from "react";

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddItemModal({ isOpen, onClose }: AddItemModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const options = [
    { 
      type: 'task', 
      title: 'Add Task', 
      description: 'One-time action to complete',
      icon: '✓',
      color: 'border-l-warning'
    },
    { 
      type: 'habit', 
      title: 'Add Habit', 
      description: 'Recurring activity to track',
      icon: '🔄',
      color: 'border-l-primary'
    },
    { 
      type: 'event', 
      title: 'Add Event', 
      description: 'Scheduled appointment or meeting',
      icon: '📅',
      color: 'border-l-accent'
    },
  ];

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Bottom Sheet - Centered on larger screens */}
      <div className="flex items-end justify-center min-h-full">
        <div className={`
          w-full max-w-md bg-surface rounded-t-3xl
          transform transition-transform duration-300 ease-out
          ${isOpen ? 'translate-y-0' : 'translate-y-full'}
        `}>
          {/* Handle */}
          <div className="flex justify-center pt-4 pb-2">
            <div className="w-12 h-1 bg-gray-400 rounded-full" />
          </div>
          
          {/* Header */}
          <div className="px-6 py-4 border-b border-bg">
            <h2 className="text-xl font-semibold text-white">Add New Item</h2>
            <p className="text-gray-400 text-sm mt-1">Choose what you'd like to track</p>
          </div>
          
          {/* Options */}
          <div className="px-6 py-4 space-y-3">
            {options.map((option) => (
              <button
                key={option.type}
                onClick={() => {
                  // Handle option selection here
                  console.log(`Selected: ${option.type}`);
                  onClose();
                }}
                className={`
                  w-full bg-bg rounded-lg p-4 border-l-4 ${option.color}
                  transition-all duration-200 hover:bg-bg/80
                  text-left
                `}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{option.icon}</span>
                  <div>
                    <h3 className="font-medium text-white">{option.title}</h3>
                    <p className="text-sm text-gray-400">{option.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          
          {/* Cancel Button */}
          <div className="px-6 py-4 pb-8">
            <button
              onClick={onClose}
              className="w-full py-3 text-gray-400 hover:text-white transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}