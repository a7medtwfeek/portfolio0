import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaRocket, FaCode, FaLightbulb, FaUsers, FaServer } from 'react-icons/fa';

const DEPI = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    const achievements = [
        {
            icon: FaRocket,
            title: '6 Months',
            subtitle: 'Intensive Training',
            color: 'from-purple-500 to-pink-500',
        },
        {
            icon: FaCode,
            title: 'Multiple Projects',
            subtitle: 'Real-world Solutions',
            color: 'from-blue-500 to-cyan-500',
        },
        {
            icon: FaLightbulb,
            title: 'Problem Solving',
            subtitle: 'Practical Experience',
            color: 'from-green-500 to-emerald-500',
        },
        {
            icon: FaUsers,
            title: 'Collaboration',
            subtitle: 'Team Development',
            color: 'from-orange-500 to-red-500',
        },
    ];

    const timeline = [
        { month: 'Month 1-2', focus: 'C# Fundamentals & OOP' },
        { month: 'Month 3-4', focus: 'ASP.NET Core & Web API' },
        { month: 'Month 5-6', focus: 'Advanced Topics & Projects' },
    ];

    return (
        <section id="depi" className="py-20 px-4 relative overflow-hidden" ref={ref}>
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-primary-950/20 to-gray-950">
                <motion.div
                    className="absolute inset-0 opacity-10"
                    animate={{
                        backgroundPosition: ['0% 0%', '100% 100%'],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        repeatType: 'reverse',
                    }}
                    style={{
                        backgroundImage: 'radial-gradient(circle, #00e6c8 1px, transparent 1px)',
                        backgroundSize: '50px 50px',
                    }}
                />
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <motion.div
                        className="inline-block mb-6"
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    >
                        <FaServer className="text-7xl text-purple-500" />
                    </motion.div>
                    <h2 className="text-5xl md:text-6xl font-bold mb-4 text-gradient">
                        Digital Egypt Pioneers Initiative
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mb-6"></div>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        6-Month Intensive Back-End .NET Development Track
                    </p>
                </motion.div>

                {/* Achievements Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    {achievements.map((achievement, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            className="glass p-6 rounded-2xl text-center relative overflow-hidden group"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>

                            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${achievement.color} flex items-center justify-center mx-auto mb-4 relative z-10`}>
                                <achievement.icon className="text-3xl text-white" />
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-2 relative z-10">{achievement.title}</h3>
                            <p className="text-gray-400 relative z-10">{achievement.subtitle}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Timeline */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="glass p-8 md:p-12 rounded-2xl mb-16"
                >
                    <h3 className="text-3xl font-bold text-center mb-12 text-white">Learning Journey</h3>
                    <div className="space-y-6">
                        {timeline.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -50 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                                className="flex items-center gap-6 group"
                            >
                                <div className="flex-shrink-0 w-32 text-right">
                                    <span className="text-accent-400 font-bold text-lg">{item.month}</span>
                                </div>
                                <div className="flex-shrink-0 w-4 h-4 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 group-hover:scale-150 transition-transform duration-300"></div>
                                <div className="flex-1 glass p-4 rounded-lg group-hover:scale-105 transition-transform duration-300">
                                    <p className="text-white font-semibold">{item.focus}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Key Highlights */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="glass p-8 rounded-2xl"
                >
                    <h3 className="text-3xl font-bold text-center mb-8 text-white">Program Highlights</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-start gap-4">
                            <div className="w-2 h-2 rounded-full bg-accent-400 mt-2 flex-shrink-0"></div>
                            <p className="text-gray-300">Comprehensive coverage of .NET ecosystem and C# programming</p>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-2 h-2 rounded-full bg-accent-400 mt-2 flex-shrink-0"></div>
                            <p className="text-gray-300">Hands-on experience with ASP.NET Core and Web API development</p>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-2 h-2 rounded-full bg-accent-400 mt-2 flex-shrink-0"></div>
                            <p className="text-gray-300">Real-world projects solving practical business problems</p>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-2 h-2 rounded-full bg-accent-400 mt-2 flex-shrink-0"></div>
                            <p className="text-gray-300">Database design and management with SQL Server</p>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-2 h-2 rounded-full bg-accent-400 mt-2 flex-shrink-0"></div>
                            <p className="text-gray-300">Clean Architecture and best practices implementation</p>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-2 h-2 rounded-full bg-accent-400 mt-2 flex-shrink-0"></div>
                            <p className="text-gray-300">Collaborative development and version control with Git</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default DEPI;
