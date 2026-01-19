import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';
import { type Message } from '../chat/ChatWindow';

interface ChatWidgetProps {
    title?: string;
    subtitle?: string;
    brandColor?: string;
}

export function ChatWidget({ title = 'FidBus Support', subtitle = 'Online', brandColor = 'bg-brand-500' }: ChatWidgetProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', text: 'Hi! How can we help you today?', sender: 'them', time: 'Now' }
    ]);
    const [inputText, setInputText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isOpen]);

    const handleSend = () => {
        if (!inputText.trim()) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            text: inputText,
            sender: 'me',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, newMessage]);
        setInputText('');

        // Simulate auto-reply
        setTimeout(() => {
            const reply: Message = {
                id: (Date.now() + 1).toString(),
                text: "Thanks for reaching out! An agent will be with you shortly.",
                sender: 'them',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
            setMessages(prev => [...prev, reply]);
        }, 1500);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-4">
            {/* Chat Popup */}
            {isOpen && (
                <div className="w-[360px] h-[500px] flex flex-col rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-200">
                    {/* Header */}
                    <div className={cn("flex items-center justify-between p-4 text-white", brandColor)}>
                        <div className="flex items-center space-x-3">
                            <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-white">
                                S
                            </div>
                            <div>
                                <h3 className="font-semibold text-sm">{title}</h3>
                                <p className="text-xs text-white/80">{subtitle}</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="rounded-full p-1 hover:bg-white/20 transition-colors"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={cn(
                                    "flex w-full",
                                    msg.sender === 'me' ? "justify-end" : "justify-start"
                                )}
                            >
                                <div
                                    className={cn(
                                        "max-w-[80%] rounded-2xl px-4 py-2.5 shadow-sm text-sm",
                                        msg.sender === 'me'
                                            ? cn("text-white rounded-tr-sm", brandColor)
                                            : "bg-white text-slate-700 border border-slate-100 rounded-tl-sm"
                                    )}
                                >
                                    <p>{msg.text}</p>
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-3 bg-white border-t border-slate-100">
                        <div className="flex items-center space-x-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 focus-within:ring-2 focus-within:ring-brand-500 focus-within:bg-white transition-all">
                            <input
                                type="text"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Send a message..."
                                className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-slate-400"
                            />
                            <button
                                onClick={handleSend}
                                disabled={!inputText.trim()}
                                className={cn("text-slate-400 hover:text-brand-600 transition-colors", inputText.trim() && "text-brand-600")}
                            >
                                <Send className="h-4 w-4" />
                            </button>
                        </div>
                        <div className="text-center mt-2">
                            <span className="text-[10px] text-slate-400">Powered by FidBus Support</span>
                        </div>
                    </div>
                </div>
            )}

            {/* Launcher Button */}
            <Button
                onClick={() => setIsOpen(!isOpen)}
                className={cn("h-14 w-14 rounded-full shadow-lg p-0 flex items-center justify-center transition-transform hover:scale-105", brandColor)}
            >
                {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-7 w-7" />}
            </Button>
        </div>
    );
}
