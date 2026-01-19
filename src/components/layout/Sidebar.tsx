import { Home, Users, Ticket, Settings, BarChart2, PieChart, MessageCircle, CreditCard, Briefcase } from 'lucide-react';
import { cn } from '../../lib/utils';

const navItems = [
    { icon: Home, label: 'Dashboard', href: '#', active: true },
    { icon: Ticket, label: 'Tickets', href: '#', badge: '12' },
    { icon: Briefcase, label: 'CRM', href: '#' },
    { icon: CreditCard, label: 'Payments', href: '#' },
    { icon: Users, label: 'Live Chat', href: '#' },
    { icon: PieChart, label: 'Reports', href: '#' },
    { icon: MessageCircle, label: 'Widget Demo', href: '#' },
    { icon: Settings, label: 'Settings', href: '#' },
];

interface SidebarProps {
    activePage?: string;
    onNavigate?: (page: string) => void;
}

export function Sidebar({ activePage = 'Dashboard', onNavigate }: SidebarProps) {
    return (
        <div className="flex h-screen w-64 flex-col border-r border-slate-200 bg-slate-850 text-white">
            <div className="flex h-16 items-center px-6">
                <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 rounded-lg bg-brand-500 flex items-center justify-center">
                        <BarChart2 className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-tight">FidBus Support</span>
                </div>
            </div>

            <nav className="flex-1 space-y-1 px-3 py-4">
                {navItems.map((item) => (
                    <button
                        key={item.label}
                        onClick={() => onNavigate?.(item.label)}
                        className={cn(
                            "w-full group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-slate-800 hover:text-white",
                            activePage === item.label
                                ? "bg-brand-900/50 text-brand-300"
                                : "text-slate-300"
                        )}
                    >
                        <div className="flex items-center space-x-3">
                            <item.icon className={cn("h-5 w-5", activePage === item.label ? "text-brand-400" : "text-slate-400 group-hover:text-white")} />
                            <span>{item.label}</span>
                        </div>
                        {item.badge && (
                            <span className="rounded-full bg-brand-500 px-2 py-0.5 text-xs font-semibold text-white">
                                {item.badge}
                            </span>
                        )}
                    </button>
                ))}
            </nav>

            <div className="border-t border-slate-800 p-4">
                <div className="flex items-center space-x-3 rounded-lg bg-slate-800 p-3">
                    <div className="h-8 w-8 rounded-full bg-brand-200 flex items-center justify-center text-brand-800 font-bold">
                        AC
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-white">Alex C.</span>
                        <span className="text-xs text-slate-400">Admin</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
