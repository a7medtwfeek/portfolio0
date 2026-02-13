import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';

const Projects = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const [selectedProject, setSelectedProject] = useState(null);
    const [filter, setFilter] = useState('all');

    const projects = [
        {
            title: 'E-Commerce API',
            description: 'RESTful API for e-commerce platform with authentication, product management, and order processing',
            longDescription: 'A comprehensive e-commerce backend built with ASP.NET Core Web API. Features include JWT authentication, role-based authorization, product catalog management, shopping cart functionality, order processing, and payment integration. Implemented using Clean Architecture principles with Entity Framework Core for data access.',
            tech: ['ASP.NET Core', 'Web API', 'SQL Server', 'Entity Framework'],
            tags: ['ASP.NET', 'SQL Server', 'C#'],
            github: 'https://github.com/a7medtwfeek',
            demo: '#',
            image: 'https://via.placeholder.com/600x400/1a1a2e/00e6c8?text=E-Commerce+API',
        },
        {
            title: 'Task Management System',
            description: 'Full-featured task management API with user authentication and real-time updates',
            longDescription: 'A robust task management system API built with ASP.NET Core. Includes user registration and authentication, project management, task assignment, priority levels, status tracking, and deadline management. Implements CRUD operations with proper validation and error handling.',
            tech: ['ASP.NET Core', 'C#', 'SQL Server', 'LINQ'],
            tags: ['ASP.NET', 'SQL Server', 'C#'],
            github: 'https://github.com/a7medtwfeek',
            demo: '#',
            image: 'https://via.placeholder.com/600x400/16213e/0070f3?text=Task+Manager',
        },
        {
            title: 'Blog Platform API',
            description: 'Blogging platform backend with post management, comments, and user profiles',
            longDescription: 'A complete blogging platform API featuring user authentication, post creation and management, comment system, category and tag management, search functionality, and user profiles. Built with Clean Architecture and implements repository pattern for data access.',
            tech: ['ASP.NET Core', 'Web API', 'Entity Framework', 'SQL Server'],
            tags: ['ASP.NET', 'SQL Server', 'C#'],
            github: 'https://github.com/a7medtwfeek',
            demo: '#',
            image: 'https://via.placeholder.com/600x400/0f3460/00e6c8?text=Blog+Platform',
        },
    ];

    const filters = ['all', 'ASP.NET', 'SQL Server', 'C#'];

    const filteredProjects = filter === 'all'
        ? projects
        : projects.filter(p => p.tags.includes(filter));

    return (
        <section id="projects" className="py-20 px-4 relative overflow-hidden" ref={ref}>
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-primary-950/10 to-gray-950"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-bold mb-4 text-gradient">Projects</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mb-8"></div>

                    {/* Filter Buttons */}
                    <div className="flex flex-wrap gap-4 justify-center">
                        {filters.map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${filter === f
                                    ? 'bg-gradient-primary text-white glow-effect'
                                    : 'glass text-gray-300 hover:text-white'
                                    }`}
                            >
                                {f === 'all' ? 'All Projects' : f}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer group"
                            onClick={() => setSelectedProject(project)}
                        >
                            <div className="relative overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60"></div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                                <p className="text-gray-400 mb-4 line-clamp-2">{project.description}</p>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tech.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 text-xs font-semibold bg-primary-900/50 text-primary-300 rounded-full"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-4">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                                    >
                                        <FaGithub /> GitHub
                                    </a>
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="flex items-center gap-2 text-gray-400 hover:text-accent-400 transition-colors"
                                    >
                                        <FaExternalLinkAlt /> Demo
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Project Modal */}
            {selectedProject && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={() => setSelectedProject(null)}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="glass rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="relative">
                            <img
                                src={selectedProject.image}
                                alt={selectedProject.title}
                                className="w-full h-64 object-cover"
                            />
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-4 right-4 p-2 bg-gray-900/80 rounded-full text-white hover:bg-gray-800 transition-colors"
                            >
                                <FaTimes className="text-xl" />
                            </button>
                        </div>

                        <div className="p-8">
                            <h3 className="text-3xl font-bold text-white mb-4">{selectedProject.title}</h3>
                            <p className="text-gray-300 mb-6 leading-relaxed">{selectedProject.longDescription}</p>

                            <div className="mb-6">
                                <h4 className="text-xl font-semibold text-white mb-3">Technologies Used</h4>
                                <div className="flex flex-wrap gap-3">
                                    {selectedProject.tech.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="px-4 py-2 bg-gradient-primary text-white rounded-lg font-semibold"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <a
                                    href={selectedProject.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors font-semibold"
                                >
                                    <FaGithub className="text-xl" /> View on GitHub
                                </a>
                                <a
                                    href={selectedProject.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-primary text-white rounded-lg transition-colors font-semibold glow-effect"
                                >
                                    <FaExternalLinkAlt /> Live Demo
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </section>
    );
};

export default Projects;
