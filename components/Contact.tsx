
import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Contact: React.FC = () => {
    const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({ threshold: 0.3 });

    return (
        <section id="contact" ref={ref} className="py-20 bg-base-200 overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className={`text-3xl font-extrabold text-brand-primary sm:text-4xl transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                    Get In Touch
                </h2>
                <p 
                  className={`mt-4 text-lg text-text-secondary max-w-2xl mx-auto transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                  style={{ transitionDelay: '200ms' }}
                >
                    Have questions or want to collaborate with us? We’d love to hear from you. Reach out to us through our official channels.
                </p>
                <div 
                  className={`mt-8 space-y-4 text-lg text-text-primary transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                  style={{ transitionDelay: '400ms' }}
                >
                    <p>
                        <strong>Email:</strong> <a href="mailto:contact@csea.org" className="text-brand-primary hover:underline">contact@csea.org</a>
                    </p>
                    <p>
                        <strong>Address:</strong> Department of CSE, University Campus, Anytown, USA 12345
                    </p>
                </div>
                <div 
                  className={`mt-10 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                  style={{ transitionDelay: '600ms' }}
                >
                    <a
                        href="mailto:contact@csea.org"
                        className="inline-block bg-brand-primary text-base-200 font-bold py-3 px-8 rounded-full text-lg hover:bg-brand-primary-dark transform hover:scale-105 transition-all duration-300"
                    >
                        Send us an Email
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contact;