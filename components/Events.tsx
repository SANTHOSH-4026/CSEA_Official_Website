import React, { useState } from 'react';
import { UPCOMING_EVENTS, PAST_EVENTS } from '../constants';
import EventCard from './EventCard';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { EventType } from '../types';

interface EventsProps {
  onViewDetails: (event: EventType) => void;
}

const Events: React.FC<EventsProps> = ({ onViewDetails }) => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 });

  const eventsToShow = activeTab === 'upcoming' ? UPCOMING_EVENTS : PAST_EVENTS;

  return (
    <section id="events" ref={ref} className="py-20 bg-base-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-12 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl font-extrabold text-brand-primary sm:text-4xl">
            Events & Workshops
          </h2>
          <p className="mt-4 text-lg text-text-secondary">
            Engage with our community through a variety of technical and professional events.
          </p>
        </div>
        <div className={`flex justify-center mb-8 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
          <div className="bg-base-100 p-1 rounded-full flex space-x-1">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-6 py-2 text-sm font-semibold rounded-full transition-colors duration-300 ${activeTab === 'upcoming' ? 'bg-brand-primary text-base-200 shadow' : 'text-text-secondary hover:text-text-primary'}`}
            >
              Upcoming
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`px-6 py-2 text-sm font-semibold rounded-full transition-colors duration-300 ${activeTab === 'past' ? 'bg-brand-primary text-base-200 shadow' : 'text-text-secondary hover:text-text-primary'}`}
            >
              Past
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {eventsToShow.map((event, index) => (
            <EventCard 
              key={event.id} 
              event={event} 
              isVisible={isVisible} 
              index={index} 
              onCardClick={() => !event.isUpcoming && onViewDetails(event)} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;