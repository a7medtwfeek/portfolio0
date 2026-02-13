import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FaDatabase, FaCode, FaServer } from 'react-icons/fa';

const Skills = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const [expandedSkill, setExpandedSkill] = useState(null);

    const skillCategories = [
        {
            title: 'Back-End Development',
            icon: FaServer,
            color: 'from-purple-500 to-pink-500',
            skills: [
                { name: 'ASP.NET Core', level: 85, details: 'Building RESTful APIs and web applications' },
                { name: 'Web API', level: 90, details: 'Designing and implementing scalable APIs' },
                { name: 'C#', level: 88, details: 'Advanced OOP concepts and LINQ' },
                { name: 'Entity Framework Core', level: 80, details: 'Database-first and code-first approaches' },
            ],
        },
        {
            title: 'Database Management',
            icon: FaDatabase,
            color: 'from-blue-500 to-cyan-500',
            skills: [
                { name: 'SQL Server', level: 85, details: 'Query optimization and database design' },
                { name: 'LINQ', level: 82, details: 'Complex queries and data manipulation' },
            ],
        },
        {
            title: 'Core Concepts',
            icon: FaCode,
            color: 'from-green-500 to-emerald-500',
            skills: [
                { name: 'OOP', level: 90, details: 'SOLID principles and design patterns' },
                { name: 'Clean Architecture', level: 78, details: 'Separation of concerns and maintainability' },
                { name: 'RESTful API Design', level: 85, details: 'Best practices and conventions' },
            ],
        },
        {
            title: 'Programming Languages',
            icon: FaCode,
            color: 'from-orange-500 to-red-500',
            skills: [
                { name: 'C#', level: 88, details: 'Primary language for .NET development' },
                { name: 'C++', level: 75, details: 'Systems programming and algorithms' },
                { name: 'Java', level: 70, details: 'OOP fundamentals and enterprise applications' },
            ],
        },
    ];

    return (
        <section id="skills" className="py-20 px-4 relative overflow-hidden" ref={ref}>
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-accent-950/10 to-gray-950"></div>

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-bold mb-4 text-gradient">Technical Skills</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {skillCategories.map((category, categoryIndex) => (
                        <motion.div
                            key={categoryIndex}
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                            className="glass p-8 rounded-2xl hover:scale-105 transition-transform duration-300"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className={`p-3 rounded-lg bg-gradient-to-br ${category.color}`}>
                                    <category.icon className="text-2xl text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                            </div>

                            <div className="space-y-6">
                                {category.skills.map((skill, skillIndex) => {
                                    const skillId = `${categoryIndex}-${skillIndex}`;
                                    const isExpanded = expandedSkill === skillId;

                                    return (
                                        <div key={skillIndex}>
                                            <div className="flex justify-between mb-2">
                                                <button
                                                    onClick={() => setExpandedSkill(isExpanded ? null : skillId)}
                                                    className="text-gray-300 hover:text-white transition-colors font-medium text-left"
                                                >
                                                    {skill.name}
                                                </button>
                                                <span className="text-accent-400 font-semibold">{skill.level}%</span>
                                            </div>

                                            <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={isInView ? { width: `${skill.level}%` } : {}}
                                                    transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.1 }}
                                                    className={`h-full bg-gradient-to-r ${category.color} rounded-full relative`}
                                                >
                                                    <motion.div
                                                        className="absolute inset-0 bg-white/30"
                                                        animate={{ x: ['-100%', '100%'] }}
                                                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                                                    />
                                                </motion.div>
                                            </div>

                                            <motion.div
                                                initial={false}
                                                animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="overflow-hidden"
                                            >
                                                <p className="text-sm text-gray-400 mt-2 pl-2 border-l-2 border-accent-500/50">
                                                    {skill.details}
                                                </p>
                                            </motion.div>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
