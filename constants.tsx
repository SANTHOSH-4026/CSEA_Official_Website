import React from 'react';
import { EventType, OfficeBearer, EventCategory } from './types';

export const CSEA_LOGO_URL = 'https://i.imgur.com/8l5g1Lp.png'; // Placeholder CSEA logo

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Events', href: '#events' },
  { name: 'Team', href: '#team' },
  { name: 'Contact', href: '#contact' },
];

export const UPCOMING_EVENTS: EventType[] = [
  {
    id: 1,
    title: 'Annual Tech Symposium 2024',
    category: EventCategory.Event,
    date: 'October 26, 2024',
    description: 'A full-day event featuring talks from industry leaders, project showcases, and networking opportunities.',
    imageUrl: 'https://picsum.photos/seed/techsymposium/600/400',
    isUpcoming: true,
  },
  {
    id: 2,
    title: 'React Hooks Deep Dive',
    category: EventCategory.Workshop,
    date: 'November 15, 2024',
    description: 'An interactive workshop covering advanced React Hooks patterns and state management techniques.',
    imageUrl: 'https://picsum.photos/seed/reactworkshop/600/400',
    isUpcoming: true,
  },
];

export const PAST_EVENTS: EventType[] = [
  {
    id: 3,
    title: 'CodeFest Hackathon',
    category: EventCategory.Event,
    date: 'April 12, 2024',
    description: 'A 24-hour hackathon where students collaborated to build innovative software solutions.',
    imageUrl: 'https://picsum.photos/seed/codefest/600/400',
    isUpcoming: false,
    longDescription: 'CodeFest 2024 was a massive success, bringing together over 100 students for an intense 24 hours of coding, innovation, and collaboration. Participants formed teams to tackle real-world challenges, with projects ranging from sustainable tech solutions to AI-powered educational tools. The event was judged by a panel of industry experts and faculty, who were impressed by the high level of creativity and technical skill on display.',
    gallery: [
      'https://picsum.photos/seed/codefest1/800/600',
      'https://picsum.photos/seed/codefest2/800/600',
      'https://picsum.photos/seed/codefest3/800/600',
      'https://picsum.photos/seed/codefest4/800/600',
    ]
  },
  {
    id: 4,
    title: 'Intro to Docker & Kubernetes',
    category: EventCategory.Workshop,
    date: 'March 20, 2024',
    description: 'A hands-on workshop that introduced students to containerization and orchestration fundamentals.',
    imageUrl: 'https://picsum.photos/seed/docker/600/400',
    isUpcoming: false,
    longDescription: 'This workshop provided a comprehensive introduction to the world of DevOps, focusing on Docker and Kubernetes. Attendees learned how to create, manage, and deploy containerized applications. The session included live demos and hands-on labs, allowing students to gain practical experience with these essential industry tools. Feedback was overwhelmingly positive, with many students requesting more advanced sessions.',
    gallery: [
      'https://picsum.photos/seed/docker1/800/600',
      'https://picsum.photos/seed/docker2/800/600',
    ]
  },
    {
    id: 5,
    title: 'UI/UX Design Principles',
    category: EventCategory.Workshop,
    date: 'February 5, 2024',
    description: 'A creative workshop focused on the core principles of user interface and user experience design.',
    imageUrl: 'https://picsum.photos/seed/uiux/600/400',
    isUpcoming: false,
    longDescription: 'Our UI/UX Design workshop was a deep dive into creating intuitive and beautiful digital products. Led by a senior designer from a leading tech firm, the session covered user research, wireframing, prototyping, and visual design principles. Students worked in groups on a design challenge, presenting their solutions at the end of the workshop. It was an inspiring event for aspiring designers and developers alike.',
    gallery: [
      'https://picsum.photos/seed/uiux1/800/600',
      'https://picsum.photos/seed/uiux2/800/600',
      'https://picsum.photos/seed/uiux3/800/600',
    ]
  },
  {
    id: 6,
    title: 'Alumni Connect 2024',
    category: EventCategory.Event,
    date: 'January 18, 2024',
    description: 'An exclusive event for current students to network with successful alumni in the tech industry.',
    imageUrl: 'https://picsum.photos/seed/alumni/600/400',
    isUpcoming: false,
    longDescription: 'Alumni Connect 2024 was a valuable evening of networking and mentorship. We welcomed back graduates from top companies like Google, Microsoft, and Amazon. They shared their career journeys, offered advice on breaking into the industry, and conducted mock interviews with final-year students. The event helped bridge the gap between university life and a professional career, providing students with invaluable insights and connections.',
    gallery: [
        'https://picsum.photos/seed/alumni1/800/600',
        'https://picsum.photos/seed/alumni2/800/600',
    ]
  },
];


export const OFFICE_BEARERS: OfficeBearer[] = [
  {
    id: 1,
    name: 'Alex Johnson',
    title: 'President',
    imageUrl: 'https://picsum.photos/seed/person1/400/400',
    bio: 'Leads the association with a vision for innovation and collaboration.'
  },
  {
    id: 2,
    name: 'Brenda Smith',
    title: 'Vice President',
    imageUrl: 'https://picsum.photos/seed/person2/400/400',
    bio: 'Manages internal affairs and supports all departmental activities.'
  },
  {
    id: 3,
    name: 'Charlie Brown',
    title: 'Secretary',
    imageUrl: 'https://picsum.photos/seed/person3/400/400',
    bio: 'Oversees all official communication and documentation for the CSEA.'
  },
  {
    id: 4,
    name: 'Diana Prince',
    title: 'Treasurer',
    imageUrl: 'https://picsum.photos/seed/person4/400/400',
    bio: 'Manages the association\'s finances and sponsorship activities.'
  },
  {
    id: 5,
    name: 'Ethan Hunt',
    title: 'Technical Lead',
    imageUrl: 'https://picsum.photos/seed/person5/400/400',
    bio: 'Heads all technical workshops and the development of CSEA projects.'
  },
  {
    id: 6,
    name: 'Fiona Glenanne',
    title: 'Events Coordinator',
    imageUrl: 'https://picsum.photos/seed/person6/400/400',
    bio: 'Organizes and executes all CSEA events, from workshops to symposiums.'
  },
];

export const SocialLinks = () => (
    <div className="flex space-x-6">
        <a href="#" className="text-text-secondary hover:text-brand-primary transition-colors duration-300">
            <span className="sr-only">Twitter</span>
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
            </svg>
        </a>
        <a href="#" className="text-text-secondary hover:text-brand-primary transition-colors duration-300">
            <span className="sr-only">Instagram</span>
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.792 2.013 10.146 2 12.315 2zm-1.161 4.573a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5a.75.75 0 01-.75-.75zM12 15a3 3 0 110-6 3 3 0 010 6zm-4-3a4 4 0 108 0 4 4 0 00-8 0z" clipRule="evenodd" />
            </svg>
        </a>
         <a href="#" className="text-text-secondary hover:text-brand-primary transition-colors duration-300">
            <span className="sr-only">LinkedIn</span>
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                 <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd"/>
            </svg>
        </a>
    </div>
);