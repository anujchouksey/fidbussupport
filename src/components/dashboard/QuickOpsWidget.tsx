import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Clock, MapPin, AlertTriangle, RefreshCcw, Bus, Send, Smartphone } from 'lucide-react';

export function QuickOpsWidget() {
    const [view, setView] = useState<'menu' | 'sms_delay'>('menu');
    const [phoneNumber, setPhoneNumber] = useState('+919876543210');
    const [message, setMessage] = useState('Dear Passenger, your bus (KA-01-AB-1234) is running 30 mins late due to traffic. We apologize for the delay.');

    const handleAction = (action: string) => {
        alert(`Triggered Action: ${action}`);
    };

    const handleSendNative = () => {
        // Mobile/Desktop Native SMS App
        const encodedBody = encodeURIComponent(message);
        window.open(`sms:${phoneNumber}?&body=${encodedBody}`, '_blank');
    };

    const handleSimulateGateway = () => {
        // Mock Gateway
        alert(`[Simulated Gateway] SMS sent to ${phoneNumber} successfully!\n\nMessage: "${message}"`);
        setView('menu');
    };

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                    <Bus className="h-5 w-5 text-brand-600" />
                    <span>Quick Ops (India)</span>
                </CardTitle>
            </CardHeader>
            <CardContent>
                {view === 'menu' && (
                    <div className="grid grid-cols-2 gap-3">
                        <Button
                            variant="outline"
                            className="h-auto py-3 flex flex-col items-center justify-center space-y-1 hover:bg-red-50 hover:text-red-600 hover:border-red-200"
                            onClick={() => setView('sms_delay')}
                        >
                            <Clock className="h-5 w-5" />
                            <span className="text-xs">Delay SMS</span>
                        </Button>

                        <Button
                            variant="outline"
                            className="h-auto py-3 flex flex-col items-center justify-center space-y-1 hover:bg-green-50 hover:text-green-600 hover:border-green-200"
                            onClick={() => handleAction("Boarding Point Location shared via WhatsApp to Passenger.")}
                        >
                            <MapPin className="h-5 w-5" />
                            <span className="text-xs">Share Location</span>
                        </Button>

                        <Button
                            variant="outline"
                            className="h-auto py-3 flex flex-col items-center justify-center space-y-1 hover:bg-amber-50 hover:text-amber-600 hover:border-amber-200"
                            onClick={() => handleAction("Breakdown Protocol Initiated: Relief Bus Request sent to Ops Manager.")}
                        >
                            <AlertTriangle className="h-5 w-5" />
                            <span className="text-xs">Breakdown SOS</span>
                        </Button>

                        <Button
                            variant="outline"
                            className="h-auto py-3 flex flex-col items-center justify-center space-y-1 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200"
                            onClick={() => handleAction("OTA Refund Process: RedBus/Abhibus Ticket PNR status checked.")}
                        >
                            <RefreshCcw className="h-5 w-5" />
                            <span className="text-xs">OTA Refund</span>
                        </Button>
                    </div>
                )}

                {view === 'sms_delay' && (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-xs font-medium text-slate-500">Phone Number</label>
                            <Input
                                type="text"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                className="bg-white"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-medium text-slate-500">Message</label>
                            <textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="w-full h-20 text-sm border border-slate-200 rounded-md focus:ring-brand-500 focus:border-brand-500 resize-none p-2 bg-white"
                            />
                        </div>

                        <div className="space-y-2 pt-2">
                            <Button onClick={handleSimulateGateway} className="w-full bg-brand-600 hover:bg-brand-700">
                                <Send className="w-4 h-4 mr-2" />
                                Simulate Send (Free)
                            </Button>
                            <Button variant="outline" onClick={handleSendNative} className="w-full text-slate-600">
                                <Smartphone className="w-4 h-4 mr-2" />
                                Open in SMS App
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => setView('menu')} className="w-full text-slate-400 font-normal">
                                Cancel
                            </Button>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
