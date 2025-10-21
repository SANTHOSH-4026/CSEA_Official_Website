
import React from 'react';
import { OFFICE_BEARERS } from '../constants';
import TeamMemberCard from './TeamMemberCard';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Team: React.FC = () => {
    const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 });

    return (
        <section id="team" ref={ref} className="py-20 bg-base-100 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`text-center mb-12 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="text-3xl font-extrabold text-brand-primary sm:text-4xl">
                        Meet the Office Bearers
                    </h2>
                    <p className="mt-4 text-lg text-text-secondary">
                        The dedicated team leading the CSEA forward.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12">
                    {OFFICE_BEARERS.map((bearer, index) => (
                        <TeamMemberCard key={bearer.id} member={bearer} isVisible={isVisible} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;