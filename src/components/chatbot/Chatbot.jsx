import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Chatbot.css';

const KNOWLEDGE_BASE = [
    { keywords: ['skills', 'stack', 'tech'], response: "I specialize in React, Node.js, and modern web technologies. My core stack includes React 18, Vite, TailwindCSS (or custom CSS!), and Framer Motion." },
    { keywords: ['contact', 'email', 'hire'], response: "You can reach me at hello@example.com. I'm currently open to new opportunities!" },
    { keywords: ['projects', 'work'], response: "I've built several projects including an E-Commerce Platform, a Task Management App, and this portfolio! Check out the Projects page for more." },
    { keywords: ['about', 'who'], response: "I'm a creative developer based in India with over 3 years of experience. I love building beautiful, functional web applications." },
    { keywords: ['experience', 'years'], response: "I have 3+ years of professional experience in full-stack development." },
];

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hi! I’m your AI assistant. Ask me anything about my work or skills.' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Simulate RAG processing time
        setTimeout(() => {
            const lowerInput = userMsg.content.toLowerCase();
            let response = "I'm not sure about that, but feel free to check out my About page!";

            // Simple keyword matching "RAG"
            for (const item of KNOWLEDGE_BASE) {
                if (item.keywords.some(k => lowerInput.includes(k))) {
                    response = item.response;
                    break;
                }
            }

            setMessages(prev => [...prev, { role: 'assistant', content: response }]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <>
            <button
                className={`chat-toggle glass-button ${isOpen ? 'open' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? '✕' : '💬 Ask AI'}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="chat-window glass-panel"
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="chat-header">
                            <span className="dot"></span>
                            <h3>Portfolio AI</h3>
                        </div>

                        <div className="chat-messages">
                            {messages.map((msg, i) => (
                                <div key={i} className={`message ${msg.role}`}>
                                    <div className="message-bubble">
                                        {msg.content}
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="message assistant">
                                    <div className="message-bubble typing">
                                        <span>•</span><span>•</span><span>•</span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        <form onSubmit={handleSend} className="chat-input-area">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask something..."
                                className="chat-input"
                            />
                            <button type="submit" className="send-btn">
                                →
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
