import { useState } from 'react';
import { ChatSidebar, type Contact } from '../components/chat/ChatSidebar';
import { ChatWindow } from '../components/chat/ChatWindow';

const mockContacts: Contact[] = [
    { id: '1', name: 'Alice Smith', avatar: 'AS', lastMessage: 'Thanks for the help!', time: '10:04 AM', unread: 0, status: 'online' },
    { id: '2', name: 'Bob Jones', avatar: 'BJ', lastMessage: 'Is this feature available?', time: 'Yesterday', unread: 2, status: 'busy' },
    { id: '3', name: 'Charlie Day', avatar: 'CD', lastMessage: 'Payment issue resolved.', time: '2 days ago', unread: 0, status: 'offline' },
    { id: '4', name: 'Sarah Lee', avatar: 'SL', lastMessage: 'Can you check ticket #1021?', time: '1 week ago', unread: 0, status: 'online' },
];

export function ChatPage() {
    const [activeContactId, setActiveContactId] = useState<string>(mockContacts[0].id);
    const activeContact = mockContacts.find(c => c.id === activeContactId) || mockContacts[0];

    return (
        <div className="flex h-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="hidden md:block">
                <ChatSidebar
                    contacts={mockContacts}
                    activeId={activeContactId}
                    onSelect={setActiveContactId}
                />
            </div>
            <div className="flex-1 flex flex-col min-w-0">
                <ChatWindow contact={activeContact} />
            </div>
        </div>
    );
}
