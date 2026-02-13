import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaCertificate, FaCalendar, FaAward } from 'react-icons/fa';

const Certifications = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    const certifications = [
        {
            title: 'HTML and CSS',
            issuer: 'Information Technology Institute (ITI)',
            date: 'April 2024',
            icon: FaCertificate,
            color: 'from-orange-500 to-red-500',
            skills: ['HTML5', 'CSS3', 'Responsive Design'],
        },
        {
            title: 'C# Complete Master Course',
            issuer: 'Udemy',
            date: 'October 2025',
            icon: FaAward,
            color: 'from-purple-500 to-pink-500',
            skills: ['C#', 'OOP', '.NET Framework', 'Advanced Concepts'],
        },
        {
            title: 'Java for Beginners',
            issuer: 'Udemy',
            date: 'February 2024',
            icon: FaAward,
            color: 'from-blue-500 to-cyan-500',
            skills: ['Java', 'OOP', 'Core Java', 'Programming Fundamentals'],
        },
    ];

    return (
        <section id="certifications" className="py-20 px-4 relative overflow-hidden" ref={ref}>
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-accent-950/10 to-gray-950"></div>

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-bold mb-4 text-gradient">Certifications</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50, rotateY: -15 }}
                            animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            whileHover={{ scale: 1.05, rotateY: 5 }}
                            className="glass rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
                        >
                            {/* Animated Background Gradient */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

                            {/* Icon */}
                            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${cert.color} flex items-center justify-center mb-4 relative z-10`}>
                                <cert.icon className="text-3xl text-white" />
                            </div>

                            {/* Content */}
                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold text-white mb-2">{cert.title}</h3>
                                <p className="text-gray-400 mb-3 flex items-center gap-2">
                                    <FaAward className="text-accent-400" />
                                    {cert.issuer}
                                </p>
                                <p className="text-gray-500 mb-4 flex items-center gap-2 text-sm">
                                    <FaCalendar className="text-primary-400" />
                                    {cert.date}
                                </p>

                                {/* Skills Tags */}
                                <div className="flex flex-wrap gap-2">
                                    {cert.skills.map((skill, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 text-xs font-semibold bg-gray-800/80 text-gray-300 rounded-full border border-gray-700"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Decorative Corner */}
                            <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${cert.color} opacity-20 blur-2xl`}></div>
                        </motion.div>
                    ))}
                </div>

                {/* Achievement Badge */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="mt-16 text-center"
                >
                    <div className="inline-block glass px-8 py-4 rounded-full">
                        <p className="text-lg text-gray-300">
                            <span className="text-accent-400 font-bold text-2xl">3</span> Professional Certifications Earned
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Certifications;
