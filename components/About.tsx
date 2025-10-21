
import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const About: React.FC = () => {
    const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({ threshold: 0.2 });

    return (
        <section id="about" ref={ref} className="py-20 bg-base-100 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`text-center mb-12 transition-all duration-1000 ease-in-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="text-3xl font-extrabold text-brand-primary sm:text-4xl">
                        About CSEA
                    </h2>
                    <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
                        Fostering a community of innovators and problem-solvers.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className={`space-y-8 transition-all duration-1000 ease-in-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: '200ms' }}>
                        <div>
                            <h3 className="text-2xl font-bold text-text-primary mb-2">Our Mission</h3>
                            <p className="text-text-secondary leading-relaxed">
                                To provide a platform for students to explore the frontiers of computer science, to promote a culture of collaborative learning and innovation, and to bridge the gap between academic theory and real-world application. We empower our members with the skills and network needed to excel in the tech industry.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-text-primary mb-2">Our Vision</h3>
                            <p className="text-text-secondary leading-relaxed">
                                To be a leading student-run organization recognized for its contribution to the tech community through impactful events, workshops, and projects. We aspire to create a dynamic environment where every member is inspired to achieve their full potential and become a leader in technology.
                            </p>
                        </div>
                    </div>
                    <div className={`flex justify-center items-center transition-all duration-1000 ease-in-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`} style={{ transitionDelay: '400ms' }}>
                        <img 
                            src="https://picsum.photos/seed/aboutus/500/500" 
                            alt="Team collaboration" 
                            className="rounded-lg shadow-2xl object-cover w-full max-w-md h-auto"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;