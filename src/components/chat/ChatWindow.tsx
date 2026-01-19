import { Send, Phone, Video, MoreHorizontal, Paperclip } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';
import { type Contact } from './ChatSidebar';
import { useState, useRef, useEffect } from 'react';

export interface Message {
    id: string;
    text: string;
    sender: 'me' | 'them';
    time: string;
}

interface ChatWindowProps {
    contact: Contact;
}

export function ChatWindow({ contact }: ChatWindowProps) {
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', text: "Hi there! I'm having trouble with my recent order.", sender: 'them', time: '10:00 AM' },
        { id: '2', text: "Hello! I'd be happy to help you with that. Can you please provide your order number?", sender: 'me', time: '10:02 AM' },
        { id: '3', text: "Sure, it's #12345.", sender: 'them', time: '10:03 AM' },
        { id: '4', text: "Thanks! Let me check the status for you right away.", sender: 'me', time: '10:04 AM' },
    ]);
    const [inputText, setInputText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, contact]); // Scroll on new message or contact switch

    // Reset messages when contact changes (mock data simulation)
    useEffect(() => {
        // In a real app, you'd fetch messages for the contact ID here.
        // For demo, we just keep the same mock messages but maybe shuffle simulate different chat? 
        // Let's just keep it simple.
    }, [contact.id])

    const handleSend = () => {
        if (!inputText.trim()) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            text: inputText,
            sender: 'me',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages([...messages, newMessage]);
        setInputText('');
    };

    return (
        <div className="flex h-full flex-1 flex-col bg-slate-50/50">
            {/* Chat Header */}
            <div className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
                <div className="flex items-center space-x-3">
                    <div className="relative">
                        <div className="h-10 w-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold">
                            {contact.avatar || contact.name.charAt(0)}
                        </div>
                        <span className={cn(
                            "absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white",
                            contact.status === 'online' ? 'bg-green-500' : 'bg-slate-400'
                        )} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-slate-900">{contact.name}</h3>
                        <span className="text-xs text-slate-500">
                            {contact.status === 'online' ? 'Active now' : 'Last seen recently'}
                        </span>
                    </div>
                </div>

                <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" className="hidden sm:flex">
                        <Phone className="h-4 w-4 text-slate-500" />
                    </Button>
                    <Button variant="ghost" size="sm" className="hidden sm:flex">
                        <Video className="h-4 w-4 text-slate-500" />
                    </Button>
                    <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4 text-slate-500" />
                    </Button>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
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
                                "max-w-[70%] rounded-2xl px-4 py-2.5 shadow-sm text-sm",
                                msg.sender === 'me'
                                    ? "bg-brand-500 text-white rounded-tr-sm"
                                    : "bg-white text-slate-700 border border-slate-100 rounded-tl-sm"
                            )}
                        >
                            <p>{msg.text}</p>
                            <div className={cn(
                                "mt-1 text-[10px] text-right opacity-70",
                                msg.sender === 'me' ? "text-brand-100" : "text-slate-400"
                            )}>
                                {msg.time}
                            </div>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-slate-200 bg-white p-4">
                <div className="flex items-center space-x-2 rounded-lg border border-slate-200 bg-slate-50 p-2 focus-within:ring-2 focus-within:ring-brand-500 focus-within:border-transparent focus-within:bg-white transition-all">
                    <Button variant="ghost" size="sm" className="h-8 w-8 rounded-full p-0 text-slate-400 hover:text-slate-600">
                        <Paperclip className="h-4 w-4" />
                    </Button>
                    <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Type your message..."
                        className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                    />
                    <Button
                        variant="primary"
                        size="sm"
                        className="h-8 w-8 rounded-full p-0 flex items-center justify-center shrink-0"
                        onClick={handleSend}
                    >
                        <Send className="h-4 w-4 ml-0.5" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
