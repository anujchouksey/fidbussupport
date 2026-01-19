import { Search } from 'lucide-react';
import { Input } from '../ui/Input';
import { cn } from '../../lib/utils';

export interface Contact {
    id: string;
    name: string;
    avatar: string;
    lastMessage: string;
    time: string;
    unread: number;
    status: 'online' | 'offline' | 'busy';
}

interface ChatSidebarProps {
    contacts: Contact[];
    activeId: string;
    onSelect: (id: string) => void;
}

export function ChatSidebar({ contacts, activeId, onSelect }: ChatSidebarProps) {
    return (
        <div className="flex h-full w-80 flex-col border-r border-slate-200 bg-white">
            <div className="p-4 border-b border-slate-100">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Messages</h2>
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                    <Input
                        placeholder="Search conversations..."
                        className="pl-9 bg-slate-50 border-slate-200"
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto">
                {contacts.map((contact) => (
                    <button
                        key={contact.id}
                        onClick={() => onSelect(contact.id)}
                        className={cn(
                            "w-full flex items-start space-x-3 p-4 transition-colors hover:bg-slate-50 text-left border-b border-slate-50",
                            activeId === contact.id ? "bg-brand-50 hover:bg-brand-100/50" : ""
                        )}
                    >
                        <div className="relative flex-shrink-0">
                            <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-medium">
                                {contact.avatar || contact.name.charAt(0)}
                            </div>
                            <span className={cn(
                                "absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white",
                                contact.status === 'online' ? 'bg-green-500' :
                                    contact.status === 'busy' ? 'bg-red-500' : 'bg-slate-400'
                            )} />
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                                <span className={cn("font-medium truncate", activeId === contact.id ? "text-brand-900" : "text-slate-900")}>
                                    {contact.name}
                                </span>
                                <span className="text-xs text-slate-400 whitespace-nowrap">{contact.time}</span>
                            </div>
                            <p className={cn("text-sm truncate", activeId === contact.id ? "text-brand-700 font-medium" : "text-slate-500")}>
                                {contact.lastMessage}
                            </p>
                        </div>

                        {contact.unread > 0 && (
                            <div className="flex-shrink-0">
                                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-[10px] font-bold text-white">
                                    {contact.unread}
                                </span>
                            </div>
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
}
