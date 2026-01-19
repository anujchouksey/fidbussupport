import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Plus, MoreHorizontal, Bus, Calendar, Users, MapPin } from 'lucide-react';
import { cn } from '../lib/utils';

// Types
type StageId = 'new' | 'quote' | 'negotiation' | 'booked';
type Deal = {
    id: string;
    customer: string;
    title: string;
    amount: string;
    source: string;
    destination: string;
    passengers: number;
    date: string;
    stage: StageId;
};

// Initial Data
const initialDeals: Deal[] = [
    { id: '1', customer: 'Greenwood High', title: 'Annual Field Trip', amount: '₹45,000', source: 'Bangalore', destination: 'Mysore', passengers: 45, date: '2023-11-15', stage: 'new' },
    { id: '2', customer: 'Infosys Team', title: 'Corporate Retreat', amount: '₹1,20,000', source: 'Bangalore', destination: 'Coorg', passengers: 120, date: '2023-12-01', stage: 'quote' },
    { id: '3', customer: 'Smith Wedding', title: 'Wedding Guest Transport', amount: '₹85,000', source: 'Mumbai', destination: 'Goa', passengers: 80, date: '2023-11-20', stage: 'negotiation' },
    { id: '4', customer: 'Tech Summit', title: 'VIP Shuttle', amount: '₹30,000', source: 'Airport', destination: 'Hotel', passengers: 15, date: '2023-10-30', stage: 'booked' },
];

const stages: { id: StageId; label: string; color: string }[] = [
    { id: 'new', label: 'New Inquiry', color: 'bg-blue-50 border-blue-200' },
    { id: 'quote', label: 'Quote Sent', color: 'bg-amber-50 border-amber-200' },
    { id: 'negotiation', label: 'Negotiation', color: 'bg-purple-50 border-purple-200' },
    { id: 'booked', label: 'Booked', color: 'bg-green-50 border-green-200' },
];

export function CRMPage() {
    const [deals] = useState<Deal[]>(initialDeals);

    // Helper to filter deals by stage
    const getDealsByStage = (stage: StageId) => deals.filter(d => d.stage === stage);

    return (
        <div className="h-full flex flex-col space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Bus Charter CRM</h1>
                    <p className="text-slate-500">Manage bulk leads and charter requests.</p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> New Deal
                </Button>
            </div>

            <div className="flex-1 overflow-x-auto">
                <div className="flex space-x-6 min-w-max pb-4 h-full">
                    {stages.map((stage) => (
                        <div key={stage.id} className="w-80 flex flex-col space-y-4">
                            {/* Column Header */}
                            <div className={cn("flex items-center justify-between p-3 rounded-lg border", stage.color)}>
                                <h3 className="font-semibold text-slate-800">{stage.label}</h3>
                                <span className="text-xs font-bold text-slate-600 bg-white/50 px-2 py-0.5 rounded-full">
                                    {getDealsByStage(stage.id).length}
                                </span>
                            </div>

                            {/* Deal Cards */}
                            <div className="flex-1 space-y-3">
                                {getDealsByStage(stage.id).map((deal) => (
                                    <Card key={deal.id} className="cursor-pointer hover:shadow-md transition-shadow group">
                                        <div className="p-4 space-y-3">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <span className="text-xs text-slate-500 font-medium">{deal.customer}</span>
                                                    <h4 className="font-bold text-slate-800 text-sm">{deal.title}</h4>
                                                </div>
                                                <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-100 rounded text-slate-400">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </button>
                                            </div>

                                            <div className="text-2xl font-bold text-brand-600">{deal.amount}</div>

                                            <div className="space-y-2 text-xs text-slate-600">
                                                <div className="flex items-center">
                                                    <MapPin className="h-3.5 w-3.5 mr-2 text-slate-400" />
                                                    <span className="truncate">{deal.source} <span className="text-slate-400">→</span> {deal.destination}</span>
                                                </div>
                                                <div className="flex items-center">
                                                    <Users className="h-3.5 w-3.5 mr-2 text-slate-400" />
                                                    <span>{deal.passengers} Pax</span>
                                                </div>
                                                <div className="flex items-center">
                                                    <Calendar className="h-3.5 w-3.5 mr-2 text-slate-400" />
                                                    <span>{deal.date}</span>
                                                </div>
                                            </div>

                                            {stage.id === 'booked' && (
                                                <div className="pt-2 border-t border-slate-100 flex items-center text-green-600 text-xs font-bold">
                                                    <Bus className="h-3.5 w-3.5 mr-1.5" /> Trip Scheduled
                                                </div>
                                            )}
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
