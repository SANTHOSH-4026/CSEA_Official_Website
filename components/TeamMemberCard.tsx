
import React from 'react';
import { OfficeBearer } from '../types';

interface TeamMemberCardProps {
  member: OfficeBearer;
  isVisible: boolean;
  index: number;
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member, isVisible, index }) => {
  return (
    <div 
      className={`group text-center transition-all duration-500 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
      style={{ transitionDelay: `${200 + index * 100}ms` }}
    >
      <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden shadow-lg transform group-hover:scale-105 transition-transform duration-300">
        <img className="w-full h-full object-cover" src={member.imageUrl} alt={member.name} />
      </div>
      <div className="mt-4">
        <h3 className="text-xl font-bold text-text-primary">{member.name}</h3>
        <p className="text-brand-secondary font-semibold">{member.title}</p>
        <p className="text-text-secondary text-sm mt-2">{member.bio}</p>
      </div>
    </div>
  );
};

export default TeamMemberCard;