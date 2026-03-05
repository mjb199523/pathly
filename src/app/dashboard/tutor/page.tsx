'use client';
import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { FiSend, FiCpu, FiBook, FiInfo, FiHelpCircle, FiArrowRight } from 'react-icons/fi';

type Message = {
    id: string;
    role: 'user' | 'assistant';
    content: string;
};

export default function AITutorPage() {
    const { user } = useAuth();
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: `Hi ${user?.name}! I'm your AI Tutor. I can explain complex science concepts, help with math problems, or quiz you on any subject. What are we learning today?`
        }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = async (customPrompt?: string) => {
        const textToSend = customPrompt || input;
        if (!textToSend.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: textToSend
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Simulate AI Response (In production, this would call OpenAI/GPT API)
        setTimeout(() => {
            let response = '';
            if (textToSend.toLowerCase().includes('explain') || textToSend.toLowerCase().includes('what is')) {
                response = `Since you're in Class ${user?.class_level}, let me explain this simply. Think of it like this: [Simple Analogy here]. Key thing to remember is...`;
            } else if (textToSend.toLowerCase().includes('quiz')) {
                response = `Great! Here's a quick quiz for you:\n\n1. What is the main component of...?\n2. Why does X happen when Y...?\n\nTry answering these!`;
            } else {
                response = `That's an interesting question about ${textToSend}. In the context of your Class ${user?.class_level} curriculum, the most important part to understand is...`;
            }

            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: response
            };
            setMessages(prev => [...prev, assistantMessage]);
            setIsTyping(false);
        }, 1500);
    };

    const quickActions = [
        { label: 'Explain Concept', icon: <FiInfo />, prompt: 'Explain the concept simply for a class ' + user?.class_level + ' student with examples.' },
        { label: 'Give Example', icon: <FiBook />, prompt: 'Can you give me real-world examples of what we just discussed?' },
        { label: 'Quiz Me', icon: <FiHelpCircle />, prompt: 'Generate a 5-question quiz based on our conversation so far.' },
    ];

    return (
        <div className="flex flex-col h-[calc(100vh-180px)] animate-fade-in">
            <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
                <div>
                    <h1 className="heading-md">AI Personal Tutor</h1>
                    <p className="text-secondary">Ask anything, learn simply, and master your subjects.</p>
                </div>
                <div className="glass-card" style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', borderStyle: 'dashed' }}>
                    <span className="text-accent" style={{ fontWeight: '600', fontSize: '0.85rem' }}>AI Model: Pathly-GPT 4.0</span>
                </div>
            </div>

            <div className="glass-card flex-1 flex flex-col p-0 overflow-hidden">
                {/* Messages area */}
                <div className="chat-messages" style={{ background: 'rgba(0,0,0,0.1)' }}>
                    {messages.map((msg) => (
                        <div key={msg.id} className={`chat-message ${msg.role}`}>
                            {msg.role === 'assistant' && (
                                <div className="stat-icon" style={{ background: 'var(--gradient-primary)', color: 'white', width: '32px', height: '32px', fontSize: '0.9rem' }}>
                                    <FiCpu />
                                </div>
                            )}
                            <div className="chat-bubble">
                                {msg.content}
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="chat-message assistant">
                            <div className="stat-icon" style={{ background: 'var(--gradient-primary)', color: 'white', width: '32px', height: '32px', fontSize: '0.9rem' }}>
                                <FiCpu />
                            </div>
                            <div className="chat-bubble" style={{ padding: '10px 15px' }}>
                                <div className="typing-indicator">
                                    <div className="typing-dot"></div>
                                    <div className="typing-dot"></div>
                                    <div className="typing-dot"></div>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Quick Actions */}
                <div className="flex gap-2 p-3 overflow-x-auto" style={{ borderTop: '1px solid var(--border-glass)' }}>
                    {quickActions.map((action) => (
                        <button
                            key={action.label}
                            onClick={() => handleSend(action.prompt)}
                            className="chip hover:border-accent active"
                            style={{ cursor: 'pointer', whiteSpace: 'nowrap' }}
                        >
                            {action.icon} {action.label}
                        </button>
                    ))}
                </div>

                {/* Input area */}
                <form
                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                    className="chat-input-area"
                    style={{ background: 'var(--bg-card)' }}
                >
                    <input
                        type="text"
                        className="chat-input"
                        placeholder="Ask me about physics, history, coding..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary btn-icon" disabled={!input.trim() || isTyping}>
                        <FiSend />
                    </button>
                </form>
            </div>
        </div>
    );
}
