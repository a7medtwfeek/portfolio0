import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Basic validation
        if (!formData.name || !formData.email || !formData.message) {
            setStatus('error');
            setTimeout(() => setStatus(''), 3000);
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setStatus('error');
            setTimeout(() => setStatus(''), 3000);
            return;
        }

        // Simulate form submission
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus(''), 5000);
    };

    const socialLinks = [
        {
            icon: FaLinkedin,
            href: 'https://www.linkedin.com/in/ahmedtwfeek',
            label: 'LinkedIn',
            color: 'hover:text-blue-500',
        },
        {
            icon: FaGithub,
            href: 'https://github.com/a7medtwfeek',
            label: 'GitHub',
            color: 'hover:text-white',
        },
        {
            icon: FaEnvelope,
            href: 'mailto:ahmedtwfeek010943926@gmail.com',
            label: 'Email',
            color: 'hover:text-red-500',
        },
        {
            icon: FaPhone,
            href: 'tel:+201092170896',
            label: 'Phone',
            color: 'hover:text-green-500',
        },
    ];

    return (
        <section id="contact" className="py-20 px-4 relative overflow-hidden" ref={ref}>
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-accent-950/10 to-gray-950"></div>

            <div className="max-w-5xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-bold mb-4 text-gradient">Get In Touch</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mb-6"></div>
                    <p className="text-xl text-gray-300">
                        Let's discuss your next project or opportunity
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-gray-300 mb-2 font-semibold">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-accent-500 transition-colors"
                                    placeholder="Your name"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-gray-300 mb-2 font-semibold">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-accent-500 transition-colors"
                                    placeholder="your.email@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-gray-300 mb-2 font-semibold">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-accent-500 transition-colors resize-none"
                                    placeholder="Your message..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full px-8 py-4 bg-gradient-primary text-white font-semibold rounded-lg hover:scale-105 transition-transform duration-300 glow-effect flex items-center justify-center gap-2"
                            >
                                <FaPaperPlane /> Send Message
                            </button>

                            {/* Status Messages */}
                            {status === 'success' && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400 text-center"
                                >
                                    Message sent successfully! I'll get back to you soon.
                                </motion.div>
                            )}

                            {status === 'error' && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-center"
                                >
                                    Please fill in all fields with valid information.
                                </motion.div>
                            )}
                        </form>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="space-y-8"
                    >
                        <div className="glass p-8 rounded-2xl">
                            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>

                            <div className="space-y-4">
                                <a
                                    href="mailto:ahmedtwfeek010943926@gmail.com"
                                    className="flex items-center gap-4 text-gray-300 hover:text-accent-400 transition-colors group"
                                >
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <FaEnvelope className="text-xl text-white" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Email</p>
                                        <p className="font-semibold">ahmedtwfeek010943926@gmail.com</p>
                                    </div>
                                </a>

                                <a
                                    href="tel:+201092170896"
                                    className="flex items-center gap-4 text-gray-300 hover:text-accent-400 transition-colors group"
                                >
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <FaPhone className="text-xl text-white" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Phone</p>
                                        <p className="font-semibold">+20 109 217 0896</p>
                                    </div>
                                </a>
                            </div>
                        </div>

                        <div className="glass p-8 rounded-2xl">
                            <h3 className="text-2xl font-bold text-white mb-6">Follow Me</h3>
                            <div className="grid grid-cols-2 gap-4">
                                {socialLinks.map((social, index) => (
                                    <motion.a
                                        key={index}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`flex items-center gap-3 p-4 bg-gray-900/50 rounded-lg text-gray-400 ${social.color} transition-all duration-300 hover:scale-105`}
                                        whileHover={{ y: -5 }}
                                    >
                                        <social.icon className="text-2xl" />
                                        <span className="font-semibold">{social.label}</span>
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        <div className="glass p-8 rounded-2xl text-center">
                            <p className="text-gray-300 mb-4">Available for freelance opportunities</p>
                            <div className="flex items-center justify-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                                <span className="text-green-400 font-semibold">Open to work</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
