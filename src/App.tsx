import { useState } from 'react';
import { Layout } from './components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/Card';
import { Button } from './components/ui/Button';
import { BadgeCheck, Clock, AlertCircle, TrendingUp } from 'lucide-react';
import { cn } from './lib/utils';
import { ChatPage } from './pages/Chat'; // Import ChatPage
import { WidgetDemo } from './pages/WidgetDemo';
import { PaymentsPage } from './pages/Payments';
import { CRMPage } from './pages/CRM';
import { EmbedPage } from './pages/EmbedPage';
import { QuickOpsWidget } from './components/dashboard/QuickOpsWidget';

// ... other imports

const stats = [
  { label: 'Unresolved', value: '24', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50' },
  { label: 'Overdue', value: '8', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50' },
  { label: 'Open', value: '42', icon: BadgeCheck, color: 'text-blue-500', bg: 'bg-blue-50' },
  { label: 'Due Today', value: '15', icon: TrendingUp, color: 'text-brand-500', bg: 'bg-brand-50' },
];

const tickets = [
  { id: '#1024', subject: 'Login issue on mobile app', requester: 'Alice Smith', status: 'Open', priority: 'High', agent: 'John Doe' },
  { id: '#1023', subject: 'Feature request: Dark mode', requester: 'Bob Jones', status: 'Pending', priority: 'Low', agent: 'Sarah Lee' },
  { id: '#1022', subject: 'Payment failed for subscription', requester: 'Charlie Day', status: 'Urgent', priority: 'Urgent', agent: 'John Doe' },
  { id: '#1021', subject: 'How to export data?', requester: 'Dana White', status: 'Resolved', priority: 'Medium', agent: 'Sarah Lee' },
  { id: '#1020', subject: 'Account verification pending', requester: 'Evan Rose', status: 'Open', priority: 'High', agent: 'Alex C.' },
];

function StatusBadge({ status }: { status: string }) {
  const styles = {
    Open: 'bg-blue-100 text-blue-700',
    Pending: 'bg-amber-100 text-amber-700',
    Urgent: 'bg-red-100 text-red-700',
    Resolved: 'bg-green-100 text-green-700',
  };
  return (
    <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-medium", styles[status as keyof typeof styles] || 'bg-slate-100 text-slate-700')}>
      {status}
    </span>
  );
}

// Mock Agents
const initialAgents = [
  { id: '1', name: 'John Doe', status: 'Online', tickets: 5, avatar: 'JD' },
  { id: '2', name: 'Sarah Lee', status: 'Busy', tickets: 12, avatar: 'SL' },
  { id: '3', name: 'Alex C.', status: 'Offline', tickets: 2, avatar: 'AC' },
  { id: '4', name: 'Mike Brown', status: 'Online', tickets: 3, avatar: 'MB' },
];

function DashboardContent() {
  const [agents, setAgents] = useState(initialAgents);
  const [currentTickets, setCurrentTickets] = useState(tickets);

  const assignTicket = (ticketId: string, subject: string) => {
    // Logic: Find Online agents, then sort by ticket count (Load Balancing)
    const availableAgents = agents.filter(a => a.status === 'Online').sort((a, b) => a.tickets - b.tickets);

    if (availableAgents.length > 0) {
      const selectedAgent = availableAgents[0];

      // Update Agent Load
      setAgents(prev => prev.map(a => a.id === selectedAgent.id ? { ...a, tickets: a.tickets + 1 } : a));

      // Create new ticket
      const newTicket = {
        id: ticketId,
        subject: subject,
        requester: 'New User',
        status: 'Open',
        priority: 'Medium',
        agent: selectedAgent.name
      };

      setCurrentTickets(prev => [newTicket, ...prev]);
      alert(`New Ticket ${ticketId} assigned to ${selectedAgent.name} (Load: ${selectedAgent.tickets + 1})`);
    } else {
      alert('No agents available! Ticket placed in Unassigned Queue.');
    }
  };

  const handleSimulateTicket = () => {
    const randomId = `#${Math.floor(Math.random() * 9000) + 1000}`;
    const subjects = ['Unable to book seat', 'Refund not received', 'Bus breakdown report', 'Driver rude behavior'];
    const randomSubject = subjects[Math.floor(Math.random() * subjects.length)];
    assignTicket(randomId, randomSubject);
  };

  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500">Welcome back, here's what's happening today.</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" onClick={handleSimulateTicket} className="border-brand-200 text-brand-700 bg-brand-50 hover:bg-brand-100">
            Simulate Incoming Ticket
          </Button>
          <Button variant="outline">Export Report</Button>
          <Button>+ New Ticket</Button>
        </div>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                  <p className="text-3xl font-bold text-slate-900 mt-2">{stat.value}</p>
                </div>
                <div className={cn("rounded-lg p-3", stat.bg)}>
                  <stat.icon className={cn("h-6 w-6", stat.color)} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Tickets</CardTitle>
              <a href="#" className="text-sm font-medium text-brand-600 hover:text-brand-700">View all</a>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 text-slate-500">
                    <tr>
                      <th className="px-4 py-3 font-medium">Ticket ID</th>
                      <th className="px-4 py-3 font-medium">Subject</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                      <th className="px-4 py-3 font-medium">Agent</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {currentTickets.map((ticket) => (
                      <tr key={ticket.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3 font-medium text-brand-600">{ticket.id}</td>
                        <td className="px-4 py-3 text-slate-900">{ticket.subject}
                          <div className="text-xs text-slate-500">{ticket.requester}</div>
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={ticket.status} />
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          <div className="flex items-center space-x-2">
                            <span className="h-6 w-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
                              {ticket.agent.charAt(0)}
                            </span>
                            <span>{ticket.agent}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <QuickOpsWidget />

          <Card>
            <CardHeader>
              <CardTitle>Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">Customer Satisfaction</span>
                    <span className="font-bold text-slate-900">94%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100">
                    <div className="h-2 w-[94%] rounded-full bg-green-500"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">SLA Compliance</span>
                    <span className="font-bold text-slate-900">88%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100">
                    <div className="h-2 w-[88%] rounded-full bg-brand-500"></div>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-lg bg-indigo-50 p-4 leading-relaxed border border-indigo-100">
                <h4 className="font-semibold text-indigo-900">Pro Tip</h4>
                <p className="mt-1 text-sm text-indigo-700">Automate your workflow to improve SLA compliance by up to 15%.</p>
                <Button variant="secondary" size="sm" className="mt-3 w-full">Enable Automation</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}

function App() {
  const [activePage, setActivePage] = useState(() => {
    // Check if we opened specifically for the Embed view
    const params = new URLSearchParams(window.location.search);
    return params.get('page') === 'Embed' ? 'Embed' : 'Dashboard';
  });

  // If in Embed mode, don't show the Sidebar/Layout
  if (activePage === 'Embed') {
    return <EmbedPage />;
  }

  return (
    <Layout activePage={activePage} onNavigate={setActivePage}>
      {activePage === 'Dashboard' && <DashboardContent />}
      {activePage === 'Tickets' && <div className="text-center p-10 text-slate-500">Tickets view placeholder. Click "Dashboard" or "Contacts" (Chat mock) to see more.</div>}
      {activePage === 'CRM' && <CRMPage />}
      {activePage === 'Payments' && <PaymentsPage />}
      {activePage === 'Live Chat' && <ChatPage />}
      {activePage === 'Widget Demo' && <WidgetDemo />}
      {activePage === 'Embed' && <EmbedPage />}
      {activePage === 'Reports' && <div className="text-center p-10 text-slate-500">Reports view placeholder.</div>}
      {activePage === 'Settings' && <div className="text-center p-10 text-slate-500">Settings view placeholder.</div>}
    </Layout>
  );
}

export default App;
