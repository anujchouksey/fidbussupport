import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { CreditCard, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { Input } from '../components/ui/Input';

// Declare Razorpay on window for TS
declare global {
    interface Window {
        Razorpay: any;
    }
}

interface Transaction {
    id: string;
    customer: string;
    amount: string;
    status: 'Success' | 'Pending' | 'Failed';
    date: string;
}

export function PaymentsPage() {
    const [amount, setAmount] = useState('500');
    const [transactions, setTransactions] = useState<Transaction[]>([
        { id: 'txn_123456789', customer: 'Alice Smith', amount: '₹1,200.00', status: 'Success', date: '2023-10-25' },
        { id: 'txn_987654321', customer: 'Bob Jones', amount: '₹850.00', status: 'Pending', date: '2023-10-24' },
        { id: 'txn_456789123', customer: 'Charlie Day', amount: '₹2,500.00', status: 'Success', date: '2023-10-23' },
    ]);

    const handlePayment = () => {
        const options = {
            key: "rzp_test_1DP5mmOlF5G5ag", // Demo Test Key
            amount: parseInt(amount) * 100, // Amount in paise
            currency: "INR",
            name: "FidBus Support",
            description: "Service Payment",
            image: "https://fidlogic.com/assets/img/logo.png", // Simplified logo placeholder
            handler: function (response: any) {
                // Handle success
                const newTxn: Transaction = {
                    id: response.razorpay_payment_id,
                    customer: 'Current User', // Simulated
                    amount: `₹${amount}.00`,
                    status: 'Success',
                    date: new Date().toISOString().split('T')[0]
                };
                setTransactions(prev => [newTxn, ...prev]);
                alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`);
            },
            prefill: {
                name: "FidBus User",
                email: "user@fidbus.com",
                contact: "9999999999"
            },
            theme: {
                color: "#14b8a6" // brand-500
            }
        };

        const rzp1 = new window.Razorpay(options);
        rzp1.on('payment.failed', function (response: any) {
            alert(`Payment Failed: ${response.error.description}`);
        });
        rzp1.open();
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Payments</h1>
                    <p className="text-slate-500">Manage transactions and collect payments.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Payment Request Card */}
                <Card className="md:col-span-1">
                    <CardHeader>
                        <CardTitle>Create Payment Link</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Amount (INR)</label>
                            <div className="relative">
                                <span className="absolute left-3 top-2.5 text-slate-500">₹</span>
                                <Input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    className="pl-7"
                                />
                            </div>
                        </div>
                        <Button onClick={handlePayment} className="w-full">
                            <CreditCard className="mr-2 h-4 w-4" /> Collect Payment
                        </Button>
                        <p className="text-xs text-slate-500 text-center">
                            Uses Razorpay Test Mode. No real money will be deducted.
                        </p>
                    </CardContent>
                </Card>

                {/* Transactions List */}
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Recent Transactions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-slate-200 text-slate-500">
                                    <tr>
                                        <th className="px-4 py-3 font-medium">Payment ID</th>
                                        <th className="px-4 py-3 font-medium">Customer</th>
                                        <th className="px-4 py-3 font-medium">Date</th>
                                        <th className="px-4 py-3 font-medium">Amount</th>
                                        <th className="px-4 py-3 font-medium">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {transactions.map((txn) => (
                                        <tr key={txn.id} className="hover:bg-slate-50">
                                            <td className="px-4 py-3 font-medium text-slate-600 font-mono text-xs">{txn.id}</td>
                                            <td className="px-4 py-3 text-slate-900">{txn.customer}</td>
                                            <td className="px-4 py-3 text-slate-500">{txn.date}</td>
                                            <td className="px-4 py-3 font-medium text-slate-900">{txn.amount}</td>
                                            <td className="px-4 py-3">
                                                <span className={cn(
                                                    "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
                                                    txn.status === 'Success' ? "bg-green-100 text-green-700" :
                                                        txn.status === 'Pending' ? "bg-amber-100 text-amber-700" :
                                                            "bg-red-100 text-red-700"
                                                )}>
                                                    {txn.status === 'Success' && <CheckCircle className="mr-1 h-3 w-3" />}
                                                    {txn.status === 'Pending' && <Clock className="mr-1 h-3 w-3" />}
                                                    {txn.status === 'Failed' && <AlertCircle className="mr-1 h-3 w-3" />}
                                                    {txn.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
