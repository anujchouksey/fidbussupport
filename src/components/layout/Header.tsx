import { Bell, Search, HelpCircle, Menu } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export function Header() {
    return (
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
            <div className="flex items-center space-x-4 lg:hidden">
                <Button variant="ghost" size="sm" className="-ml-2">
                    <Menu className="h-5 w-5" />
                </Button>
            </div>

            <div className="flex flex-1 items-center space-x-4 md:max-w-md">
                <div className="relative w-full">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                    <Input
                        placeholder="Search for tickets, contacts..."
                        className="pl-9 bg-slate-50 border-slate-200 focus:bg-white transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center space-x-2 md:space-x-4">
                <Button variant="ghost" size="sm" className="hidden md:flex">
                    <HelpCircle className="mr-2 h-4 w-4" />
                    <span>Help</span>
                </Button>
                <div className="relative">
                    <Button variant="ghost" size="sm" className="relative">
                        <Bell className="h-5 w-5" />
                        <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 border-2 border-white"></span>
                    </Button>
                </div>
                <Button variant="primary" size="sm" className="hidden md:flex">
                    + New Ticket
                </Button>
            </div>
        </header>
    );
}
