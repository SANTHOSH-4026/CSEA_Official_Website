import React from 'react';
import { EventType } from '../types';

interface EventCardProps {
  event: EventType;
  isVisible: boolean;
  index: number;
  onCardClick: () => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, isVisible, index, onCardClick }) => {
  const cardClasses = `
    group bg-base-100 rounded-lg shadow-md overflow-hidden transform transition-all duration-500 ease-out
    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
    ${!event.isUpcoming ? 'cursor-pointer hover:shadow-xl hover:-translate-y-2' : ''}
  `;
  
  const cardStyle = {
    transitionDelay: `${200 + index * 100}ms`,
  };

  return (
    <div className={cardClasses} style={cardStyle} onClick={onCardClick}>
      <div className="relative h-48 overflow-hidden">
        <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src={event.imageUrl} alt={event.title} />
        <div className="absolute top-0 right-0 bg-brand-secondary text-base-200 text-xs font-bold px-3 py-1 m-2 rounded-full">
          {event.category}
        </div>
      </div>
      <div className="p-6">
        <p className="text-sm text-text-secondary mb-1">{event.date}</p>
        <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-brand-primary transition-colors duration-300">
          {event.title}
        </h3>
        <p className="text-text-secondary text-sm leading-relaxed">{event.description}</p>
        {!event.isUpcoming && (
           <div className="mt-4 text-sm font-semibold text-brand-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
             View Details &rarr;
           </div>
        )}
      </div>
    </div>
  );
};

export default EventCard;