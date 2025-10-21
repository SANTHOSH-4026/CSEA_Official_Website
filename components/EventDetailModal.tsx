import React, { useEffect } from 'react';
import { EventType } from '../types';
import { Theme } from '../App';

interface EventDetailModalProps {
  event: EventType;
  onClose: () => void;
  theme: Theme;
}

const EventDetailModal: React.FC<EventDetailModalProps> = ({ event, onClose, theme }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const proseClasses = `prose max-w-none text-text-primary leading-relaxed mb-8 ${theme === 'dark' ? 'prose-invert' : ''}`;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-base-100 rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative animate-zoom-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-text-secondary hover:text-text-primary transition-colors z-10"
          aria-label="Close"
        >
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-primary mb-2">{event.title}</h2>
          <p className="text-text-secondary mb-6">{event.date}</p>

          {event.longDescription && (
            <div className={proseClasses}>
                <p>{event.longDescription}</p>
            </div>
          )}

          {event.gallery && event.gallery.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-4">Event Gallery</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {event.gallery.map((imgUrl, index) => (
                  <div key={index} className="overflow-hidden rounded-lg shadow-md">
                    <img src={imgUrl} alt={`Event gallery image ${index + 1}`} className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <style>{`
        .prose {
            --tw-prose-body: theme(colors.text-secondary);
            --tw-prose-headings: theme(colors.text-primary);
        }
        .prose-invert {
            --tw-prose-body: theme(colors.text-secondary);
            --tw-prose-headings: theme(colors.text-primary);
        }
        @keyframes fade-in {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes zoom-in {
          0% { opacity: 0; transform: scale(0.9); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
        .animate-zoom-in { animation: zoom-in 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default EventDetailModal;