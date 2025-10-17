import React, { useState, useEffect, useCallback } from 'react';
import { generateBio } from './services/geminiService';
import { GithubIcon, LinkedinIcon, TwitterIcon, ExternalLinkIcon, ReactIcon, TypeScriptIcon, TailwindIcon, NodeIcon, FigmaIcon, NextJsIcon } from './components/icons';

// Helper Components (defined outside the main component to prevent re-renders)

const Section: React.FC<{ id: string; className?: string; children: React.ReactNode }> = ({ id, className = '', children }) => (
  <section id={id} className={`w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 ${className}`}>
    {children}
  </section>
);

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-12 text-center">
    {children}
  </h2>
);

const NavLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} className="text-slate-600 hover:text-sky-500 transition-colors duration-300 font-medium">
        {children}
    </a>
);

const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
            <nav className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-4">
                <a href="#home" className="text-2xl font-bold text-sky-600 font-cairo">محمد ياسر</a>
                <div className="hidden md:flex items-center space-x-8">
                    <NavLink href="#about">About</NavLink>
                    <NavLink href="#skills">Skills</NavLink>
                    <NavLink href="#projects">Projects</NavLink>
                    <NavLink href="#contact">Contact</NavLink>
                </div>
            </nav>
        </header>
    );
};


const Hero: React.FC = () => (
    <Section id="home" className="min-h-screen flex items-center justify-center text-center !pt-0 !pb-0">
        <div className="relative z-10">
            <h1 className="font-cairo text-6xl md:text-8xl font-black text-slate-800 mb-4 animate-fade-in-down">
                محمد ياسر
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-8 animate-fade-in-up">
                Frontend Developer & Creative Thinker
            </p>
            <a href="#projects" className="bg-sky-500 text-white font-bold py-3 px-8 rounded-full hover:bg-sky-600 transition-all duration-300 transform hover:scale-105 inline-block animate-bounce">
                View My Work
            </a>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-sky-100 to-yellow-50 opacity-50 z-0"></div>
    </Section>
);

const About: React.FC = () => {
    const [bio, setBio] = useState(
        "I'm a passionate frontend developer with a love for creating beautiful, intuitive, and high-performing web applications. I thrive on turning complex problems into simple, elegant solutions. When I'm not coding, you can find me exploring new technologies or enjoying a good cup of coffee."
    );
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateBio = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const newBio = await generateBio("Mohamed Yasser");
            setBio(newBio);
        } catch (err) {
            setError("Failed to generate a new bio. Please try again.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    return (
        <Section id="about" className="bg-white">
            <SectionTitle>About Me</SectionTitle>
            <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="md:w-1/3">
                    <img src="https://picsum.photos/seed/mohamedyasser/400/400" alt="Mohamed Yasser" className="rounded-full shadow-lg mx-auto w-64 h-64 object-cover" />
                </div>
                <div className="md:w-2/3 text-center md:text-left">
                    <p className="text-lg text-slate-600 leading-relaxed mb-6">{bio}</p>
                    {error && <p className="text-red-500 mb-4">{error}</p>}
                    <button
                        onClick={handleGenerateBio}
                        disabled={isLoading}
                        className="bg-amber-400 text-slate-800 font-bold py-2 px-6 rounded-full hover:bg-amber-500 transition-all duration-300 transform hover:scale-105 disabled:bg-slate-300 disabled:cursor-not-allowed flex items-center justify-center mx-auto md:mx-0"
                    >
                        {isLoading ? (
                           <>
                           <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                               <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                               <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                           </svg>
                           Generating...
                           </>
                        ) : (
                            "✨ Generate Bio with Gemini"
                        )}
                    </button>
                </div>
            </div>
        </Section>
    );
};

const SkillCard: React.FC<{ icon: React.ReactNode; name: string }> = ({ icon, name }) => (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center justify-center text-center">
        <div className="text-sky-500 mb-4">{icon}</div>
        <h3 className="text-lg font-semibold text-slate-700">{name}</h3>
    </div>
);

const Skills: React.FC = () => {
    const skills = [
        { name: 'React', icon: <ReactIcon /> },
        { name: 'TypeScript', icon: <TypeScriptIcon /> },
        { name: 'Next.js', icon: <NextJsIcon /> },
        { name: 'Tailwind CSS', icon: <TailwindIcon /> },
        { name: 'Node.js', icon: <NodeIcon /> },
        { name: 'Figma', icon: <FigmaIcon /> },
    ];
    return (
        <Section id="skills">
            <SectionTitle>My Skills</SectionTitle>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
                {skills.map(skill => <SkillCard key={skill.name} {...skill} />)}
            </div>
        </Section>
    );
};


const ProjectCard: React.FC<{ title: string; description: string; imageUrl: string; liveUrl: string; repoUrl: string; tags: string[] }> = ({ title, description, imageUrl, liveUrl, repoUrl, tags }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden group">
        <div className="relative overflow-hidden">
            <img src={imageUrl} alt={title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out" />
            <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        </div>
        <div className="p-6">
            <div className="flex flex-wrap gap-2 mb-4">
                {tags.map(tag => <span key={tag} className="bg-sky-100 text-sky-700 text-xs font-semibold px-2.5 py-0.5 rounded-full">{tag}</span>)}
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">{title}</h3>
            <p className="text-slate-600 mb-4">{description}</p>
            <div className="flex items-center justify-end space-x-4">
                <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-sky-500 transition-colors" title="GitHub Repository">
                    <GithubIcon />
                </a>
                <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-sky-500 transition-colors" title="Live Demo">
                    <ExternalLinkIcon />
                </a>
            </div>
        </div>
    </div>
);


const Projects: React.FC = () => {
    const projects = [
        {
            title: "E-commerce Platform",
            description: "A modern, fully responsive e-commerce site built with Next.js and Tailwind CSS.",
            imageUrl: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
            liveUrl: "#",
            repoUrl: "#",
            tags: ["React", "Next.js", "Tailwind CSS"]
        },
        {
            title: "Data Dashboard",
            description: "An analytics dashboard for visualizing complex data sets with interactive charts.",
            imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
            liveUrl: "#",
            repoUrl: "#",
            tags: ["React", "D3.js", "TypeScript"]
        },
        {
            title: "Personal Blog",
            description: "A sleek and fast personal blog with a headless CMS integration.",
            imageUrl: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
            liveUrl: "#",
            repoUrl: "#",
            tags: ["Gatsby", "GraphQL", "Styled Components"]
        }
    ];

    return (
        <Section id="projects" className="bg-white">
            <SectionTitle>My Projects</SectionTitle>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map(project => <ProjectCard key={project.title} {...project} />)}
            </div>
        </Section>
    );
};

const Contact: React.FC = () => (
    <Section id="contact">
        <SectionTitle>Get In Touch</SectionTitle>
        <p className="text-center text-lg text-slate-600 max-w-2xl mx-auto mb-8">
            I'm always open to discussing new projects, creative ideas or opportunities to be part of an ambitious vision. Feel free to reach out!
        </p>
        <div className="flex justify-center items-center space-x-8">
            <a href="#" className="text-slate-500 hover:text-sky-500 transition-transform hover:scale-110"><LinkedinIcon size={32} /></a>
            <a href="#" className="text-slate-500 hover:text-sky-500 transition-transform hover:scale-110"><GithubIcon size={32} /></a>
            <a href="#" className="text-slate-500 hover:text-sky-500 transition-transform hover:scale-110"><TwitterIcon size={32} /></a>
        </div>
    </Section>
);

const Footer: React.FC = () => (
    <footer className="bg-slate-800 text-slate-400 py-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p>&copy; {new Date().getFullYear()} Mohamed Yasser. All Rights Reserved.</p>
        </div>
    </footer>
);


export default function App() {
  return (
    <div className="bg-sky-50 text-slate-700">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}