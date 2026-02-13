import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaCode, FaDatabase, FaServer } from 'react-icons/fa';
import { BiCodeAlt } from 'react-icons/bi';
import { useEffect, useState } from 'react';

const Hero = () => {
    const [text, setText] = useState('');
    const fullText = 'Back-End .NET Developer';
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (index < fullText.length) {
            setTimeout(() => {
                setText(text + fullText[index]);
                setIndex(index + 1);
            }, 100);
        }
    }, [index]);

    const techIcons = [
        { Icon: FaServer, color: 'text-purple-500', delay: 0 },
        { Icon: FaCode, color: 'text-green-500', delay: 0.2 },
        { Icon: FaDatabase, color: 'text-red-500', delay: 0.4 },
        { Icon: BiCodeAlt, color: 'text-blue-500', delay: 0.6 },
    ];

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-primary-900/20 to-accent-900/20">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
            </div>

            {/* Floating Tech Icons */}
            {techIcons.map(({ Icon, color, delay }, i) => (
                <motion.div
                    key={i}
                    className={`absolute ${color} text-6xl opacity-20`}
                    style={{
                        top: `${20 + i * 20}%`,
                        left: `${10 + i * 20}%`,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                        duration: 6,
                        delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                >
                    <Icon />
                </motion.div>
            ))}

            {/* Main Content */}
            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.h1
                        className="text-6xl md:text-8xl font-bold mb-6 text-gradient"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        Ahmed Mohamed Twfeek
                    </motion.h1>

                    <motion.div
                        className="text-2xl md:text-4xl font-semibold mb-8 h-12 text-accent-400"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        {text}
                        <span className="animate-pulse">|</span>
                    </motion.div>

                    <motion.p
                        className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                    >
                        Building clean, efficient, and scalable back-end solutions with .NET
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        className="flex flex-wrap gap-4 justify-center mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2 }}
                    >
                        <button
                            onClick={() => scrollToSection('projects')}
                            className="px-8 py-4 bg-gradient-primary text-white font-semibold rounded-lg hover:scale-105 transition-transform duration-300 glow-effect"
                        >
                            View Projects
                        </button>
                        <a
                            href="/Ahmed_Twfeek_CV.pdf"
                            download
                            className="px-8 py-4 glass text-white font-semibold rounded-lg hover:scale-105 transition-transform duration-300"
                        >
                            Download CV
                        </a>
                        <button
                            onClick={() => scrollToSection('contact')}
                            className="px-8 py-4 border-2 border-accent-500 text-accent-400 font-semibold rounded-lg hover:bg-accent-500/10 hover:scale-105 transition-all duration-300"
                        >
                            Contact Me
                        </button>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        className="flex gap-6 justify-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.4 }}
                    >
                        <a
                            href="https://github.com/a7medtwfeek"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-3xl text-gray-400 hover:text-white hover:scale-125 transition-all duration-300"
                        >
                            <FaGithub />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/ahmedtwfeek"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-3xl text-gray-400 hover:text-blue-500 hover:scale-125 transition-all duration-300"
                        >
                            <FaLinkedin />
                        </a>
                        <a
                            href="mailto:ahmedtwfeek010943926@gmail.com"
                            className="text-3xl text-gray-400 hover:text-red-500 hover:scale-125 transition-all duration-300"
                        >
                            <FaEnvelope />
                        </a>
                        <a
                            href="tel:+201092170896"
                            className="text-3xl text-gray-400 hover:text-green-500 hover:scale-125 transition-all duration-300"
                        >
                            <FaPhone />
                        </a>
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <div className="w-6 h-10 border-2 border-accent-400 rounded-full flex justify-center">
                        <motion.div
                            className="w-2 h-2 bg-accent-400 rounded-full mt-2"
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
