import { type ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface LayoutProps {
    children: ReactNode;
    activePage?: string;
    onNavigate?: (page: string) => void;
}

export function Layout({ children, activePage, onNavigate }: LayoutProps) {
    return (
        <div className="flex h-screen bg-slate-50 font-sans text-slate-900">
            <div className="hidden lg:block">
                <Sidebar activePage={activePage} onNavigate={onNavigate} />
            </div>

            <div className="flex flex-1 flex-col overflow-hidden">
                <Header />
                <main className="flex-1 overflow-y-auto p-4 md:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
