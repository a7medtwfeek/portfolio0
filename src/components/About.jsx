import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { FaGraduationCap, FaCertificate, FaCode } from 'react-icons/fa';

const Counter = ({ end, duration = 2, suffix = '' }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const increment = end / (duration * 60);
            const timer = setInterval(() => {
                start += increment;
                if (start >= end) {
                    setCount(end);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, 1000 / 60);
            return () => clearInterval(timer);
        }
    }, [isInView, end, duration]);

    return <span ref={ref}>{count}{suffix}</span>;
};

const About = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    const timeline = [
        {
            icon: FaGraduationCap,
            title: 'The Egyptian E-Learning University (EELU)',
            subtitle: "Bachelor's Degree",
            color: 'from-blue-500 to-cyan-500',
        },
        {
            icon: FaCertificate,
            title: 'Digital Egypt Pioneers Initiative (DEPI)',
            subtitle: '6-month Back-End .NET Track',
            color: 'from-purple-500 to-pink-500',
        },
        {
            icon: FaCode,
            title: 'Professional Development',
            subtitle: 'Continuous Learning & Building',
            color: 'from-green-500 to-emerald-500',
        },
    ];

    return (
        <section id="about" className="py-20 px-4 relative overflow-hidden" ref={ref}>
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-primary-950/10 to-gray-950"></div>

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-bold mb-4 text-gradient">About Me</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto"></div>
                </motion.div>

                {/* Summary */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="glass p-8 md:p-12 rounded-2xl mb-16"
                >
                    <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                        I'm a back-end developer focused on building <span className="text-accent-400 font-semibold">clean, efficient, and scalable solutions</span> using the .NET ecosystem.
                        I have a solid understanding of <span className="text-primary-400 font-semibold">Object-Oriented Programming (OOP)</span> and core programming concepts across C#, Java, and C++.
                        I enjoy designing and implementing APIs, working with databases, and writing <span className="text-accent-400 font-semibold">maintainable, performance-oriented code</span>.
                    </p>
                </motion.div>

                {/* Counters */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
                >
                    <div className="glass p-8 rounded-xl text-center hover:scale-105 transition-transform duration-300">
                        <div className="text-5xl font-bold text-gradient mb-2">
                            <Counter end={6} /> Months
                        </div>
                        <p className="text-gray-400">DEPI Intensive Program</p>
                    </div>
                    <div className="glass p-8 rounded-xl text-center hover:scale-105 transition-transform duration-300">
                        <div className="text-5xl font-bold text-gradient mb-2">
                            <Counter end={3} suffix="+" />
                        </div>
                        <p className="text-gray-400">Real-world Projects</p>
                    </div>
                    <div className="glass p-8 rounded-xl text-center hover:scale-105 transition-transform duration-300">
                        <div className="text-5xl font-bold text-gradient mb-2">
                            <Counter end={500} suffix="+" />
                        </div>
                        <p className="text-gray-400">Peer Connections</p>
                    </div>
                </motion.div>

                {/* Timeline */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="space-y-8"
                >
                    <h3 className="text-3xl font-bold text-center mb-12 text-white">My Journey</h3>
                    {timeline.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                            className="flex items-center gap-6 glass p-6 rounded-xl hover:scale-105 transition-transform duration-300"
                        >
                            <div className={`p-4 rounded-full bg-gradient-to-br ${item.color} flex-shrink-0`}>
                                <item.icon className="text-3xl text-white" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                                <p className="text-gray-400">{item.subtitle}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default About;
