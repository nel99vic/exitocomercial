import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import { Button } from '../ui/Button';
import { COMPANY_KNOWLEDGE, DEFAULT_ANSWER } from '../../data/chatbot-knowledge';

export const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hola, soy el asistente virtual. ¿Tienes preguntas sobre cómo crear tu LLC o construir crédito?", sender: 'bot' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        // 1. Add User Message
        const userMsg = { id: Date.now(), text: inputValue, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        const query = inputValue.toLowerCase();
        setInputValue('');

        // 2. Process Answer (Strict Logic)
        setTimeout(() => {
            let botResponse = DEFAULT_ANSWER;

            // Simple keyword matching optimization
            // Find the entry with the MOST matching keywords, or at least one.
            const match = COMPANY_KNOWLEDGE.find(entry =>
                entry.keywords.some(keyword => query.includes(keyword))
            );

            if (match) {
                botResponse = match.answer;
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, sender: 'bot' }]);
        }, 600);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
            {/* Chat Window */}
            {isOpen && (
                <div className="bg-card border border-border rounded-lg shadow-2xl w-80 md:w-96 mb-4 overflow-hidden pointer-events-auto flex flex-col h-[450px]">
                    {/* Header */}
                    <div className="bg-primary/10 p-4 border-b border-border flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <Bot className="text-primary" size={20} />
                            <h3 className="font-bold">Asistente Virtual</h3>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-secondary hover:text-white">
                            <X size={18} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] rounded-lg p-3 text-sm ${msg.sender === 'user'
                                        ? 'bg-primary text-black rounded-tr-none'
                                        : 'bg-secondary/10 border border-white/5 rounded-tl-none'
                                    }`}>
                                    {msg.text.split('\n').map((line, i) => (
                                        <p key={i} className="mb-1 last:mb-0">{line}</p>
                                    ))}
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSend} className="p-3 border-t border-border bg-card">
                        <div className="relative">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Escribe tu pregunta..."
                                className="w-full bg-secondary/10 border border-border rounded-full pl-4 pr-10 py-2 text-sm focus:outline-none focus:border-primary transition-colors"
                            />
                            <button
                                type="submit"
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-primary hover:text-primary-light"
                            >
                                <Send size={16} />
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Toggle Button */}
            <Button
                onClick={() => setIsOpen(!isOpen)}
                className="rounded-full w-14 h-14 shadow-lg pointer-events-auto flex items-center justify-center p-0"
                variant="primary"
            >
                {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
            </Button>
        </div>
    );
};
