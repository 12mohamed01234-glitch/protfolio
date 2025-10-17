
import React from 'react';

interface IconProps {
    size?: number;
    className?: string;
}

export const GithubIcon: React.FC<IconProps> = ({ size = 24, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
    </svg>
);

export const LinkedinIcon: React.FC<IconProps> = ({ size = 24, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle>
    </svg>
);

export const TwitterIcon: React.FC<IconProps> = ({ size = 24, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
    </svg>
);

export const ExternalLinkIcon: React.FC<IconProps> = ({ size = 24, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>
    </svg>
);


export const ReactIcon: React.FC<IconProps> = ({ size = 48, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 -10.23174 23 20.46348" width={size} height={size} className={className}>
      <circle cx="0" cy="0" r="2.05" fill="currentColor"/>
      <g stroke="currentColor" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2"/>
        <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
        <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
      </g>
    </svg>
);

export const TypeScriptIcon: React.FC<IconProps> = ({ size = 48, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 128 128" className={className}>
      <rect width="128" height="128" rx="32" fill="#3178c6"/>
      <path fill="#fff" d="M30.3 30.3h67.4v67.4H30.3z"/>
      <path fill="#3178c6" d="M82.3 64.5c0-6.1 2-11.1 5.9-15.1-1.8-1.4-3.9-2.5-6.3-3.4-2.4-.9-4.7-1.4-7-1.4-3.5 0-6.8.9-9.8 2.8-3 1.8-5.3 4.3-7 7.4-1.7 3.1-2.5 6.6-2.5 10.4 0 4.1.9 7.8 2.7 11.2 1.8 3.4 4.3 6.1 7.5 8.2 3.2 2.1 6.8 3.1 10.8 3.1 3.9 0 7.4-1 10.4-2.9 3.1-2 5.5-4.6 7.3-7.8 1.4-2.5 2.1-5.3 2.1-8.3zm-27.1 18.5c-2.4 0-4.6-1-6.5-2.8-2-1.9-3-4.2-3-7.1 0-2.6.9-4.8 2.7-6.5 1.8-1.7 4-2.6 6.5-2.6 2.6 0 4.8.9 6.5 2.6 1.7 1.7 2.6 4 2.6 6.5 0 2.8-.9 5.2-2.7 7-1.8 1.9-4 2.9-6.4 2.9z"/>
      <path fill="#fff" d="M101.8 101.8H65.7V83.3h12.9v-9.3h-13V61.1h13V51.8h-13V34.4h36.1z"/>
    </svg>
);

export const TailwindIcon: React.FC<IconProps> = ({ size = 48, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M12 2.5C18.028 2.5 19.89 7.15 21.5 9.351C21.656 9.563 21.542 9.852 21.302 9.93C18.156 10.922 17.513 15.013 19.125 17.5C19.262 17.697 19.143 17.953 18.91 18.016C16.14 18.72 13.528 17.06 12 14.5C10.472 17.06 7.86 18.72 5.09 18.016C4.857 17.953 4.738 17.697 4.875 17.5C6.487 15.013 5.844 10.922 2.698 9.93C2.458 9.852 2.344 9.563 2.5 9.351C4.11 7.15 5.972 2.5 12 2.5Z" fill="currentColor"/>
    </svg>
);

export const NodeIcon: React.FC<IconProps> = ({ size = 48, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M22.5,12.2a4.4,4.4,0,0,0-3.3-4.1,1,1,0,0,0-.9.2,1,1,0,0,0-.4.8,1.4,1.4,0,0,1,1,1.5,1.7,1.7,0,0,1-1.6,1.4h-1a1.2,1.2,0,0,1-1.1-.9,4.2,4.2,0,0,0-3.9-3.2,4.8,4.8,0,0,0-4,3.2A1.2,1.2,0,0,1,7,12H6a1.7,1.7,0,0,1-1.7-1.3,1.5,1.5,0,0,1,1-1.6,1,1,0,0,0,.3-1.9,4.4,4.4,0,0,0-3.2,4,4.2,4.2,0,0,0,3.3,4.1,1,1,0,0,0,.9-.2,1,1,0,0,0,.4-.8,1.4,1.4,0,0,1-1-1.5,1.7,1.7,0,0,1,1.6-1.4h1a1.2,1.2,0,0,1,1.1.9A4.2,4.2,0,0,0,12.2,16a4.8,4.8,0,0,0,4-3.2,1.2,1.2,0,0,1,1.1-.9h1a1.7,1.7,0,0,1,1.7,1.3,1.5,1.5,0,0,1-1,1.6,1,1,0,0,0-.3,1.9,4.2,4.2,0,0,0,3.2-4Z"/>
    </svg>
);

export const FigmaIcon: React.FC<IconProps> = ({ size = 48, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M12 21a9 9 0 110-18 9 9 0 010 18z" fill="#1ABCFe"/>
        <path d="M12 12a3 3 0 110-6 3 3 0 010 6z" fill="#0ACF83"/>
        <path d="M9 12a3 3 0 116 0 3 3 0 01-6 0z" fill="#A259FF"/>
        <path d="M9 15a3 3 0 100-6 3 3 0 000 6z" fill="#F24E1E"/>
        <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" fill="#FF7262"/>
    </svg>
);

export const NextJsIcon: React.FC<IconProps> = ({ size = 48, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 128 128" className={className}>
        <circle cx="64" cy="64" r="64" fill="#000"/>
        <path fill="url(#a)" d="M106.3 30.2 64 80.8 21.7 30.2h18.4l23.9 29.3 23.9-29.3z"/>
        <path fill="#fff" d="m85.2 30.2 11.2 11.2V30.2z"/>
        <defs>
            <linearGradient id="a" x1="64" x2="64" y1="30.2" y2="80.8" gradientUnits="userSpaceOnUse">
                <stop stop-color="#fff"/>
                <stop offset="1" stop-color="#fff" stop-opacity="0"/>
            </linearGradient>
        </defs>
    </svg>
);

