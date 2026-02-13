import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaHeart } from 'react-icons/fa';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { icon: FaGithub, href: 'https://github.com/a7medtwfeek', label: 'GitHub' },
        { icon: FaLinkedin, href: 'https://www.linkedin.com/in/ahmedtwfeek', label: 'LinkedIn' },
        { icon: FaEnvelope, href: 'mailto:ahmedtwfeek010943926@gmail.com', label: 'Email' },
        { icon: FaPhone, href: 'tel:+201092170896', label: 'Phone' },
    ];

    const quickLinks = [
        { label: 'Home', href: '#home' },
        { label: 'About', href: '#about' },
        { label: 'Skills', href: '#skills' },
        { label: 'Projects', href: '#projects' },
        { label: 'Contact', href: '#contact' },
    ];

    return (
        <footer className="relative bg-gray-950 border-t border-gray-800 py-12 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* About */}
                    <div>
                        <h3 className="text-2xl font-bold text-gradient mb-4">Ahmed Twfeek</h3>
                        <p className="text-gray-400 mb-4">
                            Back-End .NET Developer passionate about building scalable and efficient solutions.
                        </p>
                        <div className="flex gap-4">
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-2xl text-gray-400 hover:text-accent-400 transition-colors"
                                    whileHover={{ scale: 1.2, rotate: 5 }}
                                    whileTap={{ scale: 0.9 }}
                                    aria-label={social.label}
                                >
                                    <social.icon />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.href}
                                        className="text-gray-400 hover:text-accent-400 transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">Contact</h3>
                        <div className="space-y-2 text-gray-400">
                            <p>
                                <a href="mailto:ahmedtwfeek010943926@gmail.com" className="hover:text-accent-400 transition-colors">
                                    ahmedtwfeek010943926@gmail.com
                                </a>
                            </p>
                            <p>
                                <a href="tel:+201092170896" className="hover:text-accent-400 transition-colors">
                                    +20 109 217 0896
                                </a>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-800 text-center">
                    <p className="text-gray-400 flex items-center justify-center gap-2 flex-wrap">
                        <span>© {currentYear} Ahmed Mohamed Twfeek. All rights reserved.</span>
                        <span className="hidden sm:inline">|</span>
                        <span className="flex items-center gap-1">
                            Made with <FaHeart className="text-red-500 animate-pulse" /> using React & Tailwind CSS
                        </span>
                    </p>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent-500/5 rounded-full blur-3xl"></div>
        </footer>
    );
};

export default Footer;
