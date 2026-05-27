import React, { useEffect, useState } from 'react';
import { Activity, Heart, Shield, Bell, Phone, User, Settings, AlertCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import useSocket from '../hooks/useSocket';

const StatCard = ({ icon: Icon, label, value, color, risk }) => {
    const colorMap = {
        blue: 'bg-blue-500/20 text-blue-400',
        green: 'bg-green-500/20 text-green-400',
        violet: 'bg-violet-500/20 text-violet-400',
        emerald: 'bg-emerald-500/20 text-emerald-400',
        red: 'bg-red-500/20 text-red-400',
        yellow: 'bg-yellow-500/20 text-yellow-400'
    };

    const riskColorMap = {
        High: 'bg-red-500/20 text-red-400',
        Low: 'bg-emerald-500/20 text-emerald-400',
        Medium: 'bg-orange-500/20 text-orange-400',
        'N/A': 'bg-slate-500/20 text-slate-400'
    };

    return (
        <div className="glass p-6 rounded-2xl flex flex-col gap-4">
            <div className="flex justify-between items-center">
                <div className={`p-3 rounded-xl ${colorMap[color] || colorMap.blue}`}>
                    <Icon size={24} />
                </div>
                {risk && (
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${riskColorMap[risk] || riskColorMap['N/A']}`}>
                        {risk} Risk
                    </span>
                )}
            </div>
            <div>
                <p className="text-slate-400 text-sm">{label}</p>
                <h3 className="text-2xl font-bold mt-1">{value}</h3>
            </div>
        </div>
    );
};

const ActivityItem = ({ title, time, status }) => {
    const statusMap = {
        high_risk: 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]',
        needs_attention: 'bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.5)]',
        safe: 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'
    };

    return (
        <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors">
            <div className={`mt-1.5 w-2 h-2 rounded-full ${statusMap[status] || statusMap.safe}`} />
            <div className="flex-1 min-w-0">
                <p className="font-medium text-slate-200 truncate">{title}</p>
                <p className="text-[11px] text-slate-500">{new Date(time).toLocaleString()}</p>
            </div>
        </div>
    );
};

const Dashboard = () => {
    const [metrics, setMetrics] = useState([]);
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [alerts, setAlerts] = useState([]);

    const fetchData = async () => {
        try {
            const [metricsRes, logsRes] = await Promise.all([
                axios.get('/api/wellness/metrics'),
                axios.get('/api/wellness/logs')
            ]);
            setMetrics(metricsRes.data);
            setLogs(logsRes.data);
        } catch (err) {
            console.error('Error fetching dashboard data:', err);
            setError('Failed to load real-time data. Using offline view.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Real-time updates via Socket.io
    useSocket(
        () => fetchData(), // Refresh data on dashboard_update
        (alert) => {
            setAlerts(prev => [alert, ...prev]);
        }
    );

    const removeAlert = (index) => {
        setAlerts(prev => prev.filter((_, i) => i !== index));
    };

    const latestMetric = metrics[0] || { score: 0, riskLevel: 'N/A' };

    return (
        <div className="flex-1 p-8 lg:p-12 max-w-7xl mx-auto w-full">
            <header className="flex justify-between items-center mb-12">
                <div>
                    <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-violet-400">
                        Wellness Overview
                    </h1>
                    <p className="text-slate-400 mt-2">Monitoring Dad's home activity & safety</p>
                    {error && (
                        <div className="mt-4 flex items-center gap-2 text-yellow-500 text-sm bg-yellow-500/10 p-2 rounded-lg border border-yellow-500/20">
                            <AlertCircle size={16} />
                            {error}
                        </div>
                    )}
                </div>
                <div className="flex gap-4">
                    <button className="glass p-3 rounded-full hover:bg-white/10 transition-colors relative">
                        <Bell size={20} />
                        {alerts.length > 0 && <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse" />}
                    </button>
                    <div className="flex items-center gap-3 glass py-2 px-4 rounded-full">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-violet-500" />
                        <span className="font-medium">Huang K.</span>
                    </div>
                </div>
            </header>

            {/* Real-time Alerts */}
            <AnimatePresence>
                {alerts.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="mb-8 flex justify-between items-center"
                    >
                        <h2 className="text-xl font-bold text-slate-200">Pending Alerts ({alerts.length})</h2>
                        <button
                            onClick={() => setAlerts([])}
                            className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
                        >
                            Dismiss all
                        </button>
                    </motion.div>
                )}
                {alerts.map((alert, i) => (
                    <motion.div
                        key={i}
                        initial={{ height: 0, opacity: 0, marginBottom: 0 }}
                        animate={{ height: 'auto', opacity: 1, marginBottom: 16 }}
                        exit={{ height: 0, opacity: 0, marginBottom: 0 }}
                        className={`p-4 rounded-2xl flex items-center justify-between border shadow-lg ${alert.status === 'high_risk'
                            ? 'bg-red-500/10 border-red-500/50 text-red-200'
                            : 'bg-yellow-500/10 border-yellow-500/50 text-yellow-200'
                            }`}
                    >
                        <div className="flex items-center gap-4">
                            <div className={`p-2 rounded-lg ${alert.status === 'high_risk' ? 'bg-red-500/20' : 'bg-yellow-500/20'}`}>
                                <AlertCircle size={20} />
                            </div>
                            <div>
                                <p className="font-bold uppercase tracking-wider text-xs mb-0.5">
                                    {alert.status === 'high_risk' ? 'Emergency Alert' : 'Wellness Warning'}
                                </p>
                                <p className="text-sm opacity-90">{alert.message}</p>
                            </div>
                        </div>
                        <button onClick={() => removeAlert(i)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                            <X size={20} />
                        </button>
                    </motion.div>
                ))}
            </AnimatePresence>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <StatCard icon={Heart} label="Wellness Score" value={`${latestMetric.score}/100`} color="blue" risk={latestMetric.riskLevel === 'high' ? 'High' : 'Low'} />
                <StatCard icon={Activity} label="Activity Level" value={metrics.length > 0 ? "Analyzed" : "Stable"} color="green" />
                <StatCard icon={Phone} label="Last Check-in" value={logs.length > 0 ? new Date(logs[0].timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A'} color="violet" />
                <StatCard icon={Shield} label="System Status" value="Secure" color="emerald" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass p-8 rounded-3xl">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Activity className="text-blue-400" size={20} />
                        Activity Timeline (Last 30 Days)
                    </h2>
                    <div className="relative h-[350px] flex flex-col">
                        <div className="flex-1 flex gap-4">
                            {/* Y-Axis Labels */}
                            <div className="flex flex-col justify-between text-[10px] text-slate-500 font-mono pr-4 border-r border-slate-800/50 h-full py-1">
                                <span>100%</span>
                                <span>75%</span>
                                <span>50%</span>
                                <span>25%</span>
                                <span className="opacity-0">0%</span>
                            </div>

                            {metrics.length === 0 ? (
                                <div className="flex-1 flex items-center justify-center border border-dashed border-slate-800 rounded-2xl bg-slate-900/30">
                                    <p className="text-slate-500 italic text-sm">No historical data available yet</p>
                                </div>
                            ) : (
                                <div className="flex-1 flex flex-col justify-end relative">
                                    {/* Horizontal Guidelines */}
                                    <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-5">
                                        {[...Array(5)].map((_, i) => (
                                            <div key={i} className="w-full border-t border-white" />
                                        ))}
                                    </div>

                                    {/* Bars Container */}
                                    <div className="flex items-end gap-1.5 h-full overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-slate-800">
                                        {metrics.slice().reverse().map((m, i) => {
                                            const colorClass = m.score >= 80 ? 'bg-emerald-500/30 hover:bg-emerald-500/50 border-emerald-500/40' :
                                                m.score >= 60 ? 'bg-blue-500/30 hover:bg-blue-500/50 border-blue-500/40' :
                                                    m.score >= 40 ? 'bg-orange-500/30 hover:bg-orange-500/50 border-orange-500/40' :
                                                        'bg-red-500/30 hover:bg-red-500/50 border-red-500/40';

                                            return (
                                                <div key={i} className="flex-1 min-w-[12px] h-full group relative flex items-end">
                                                    <motion.div
                                                        initial={{ height: 0 }}
                                                        animate={{ height: `${m.score}%` }}
                                                        className={`w-full rounded-t-sm border-t-2 transition-all duration-300 ${colorClass}`}
                                                        title={`${new Date(m.date || m.timestamp).toLocaleDateString()}: ${m.score}%`}
                                                    />
                                                    {/* Tooltip on hover (simplified) */}
                                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                                                        {m.score}%
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                        {/* X-Axis Date Labels */}
                        <div className="flex justify-between ml-[48px] pt-4 border-t border-slate-800/50">
                            {metrics.length > 0 && (
                                <>
                                    <div className="flex flex-col items-start">
                                        <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Start Range</span>
                                        <span className="text-xs text-slate-300 font-medium">
                                            {new Date(metrics[metrics.length - 1].timestamp).toLocaleDateString([], { day: '2-digit', month: 'short' })}
                                        </span>
                                    </div>
                                    <div className="flex flex-col items-end">
                                        <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Today</span>
                                        <span className="text-xs text-blue-400 font-bold">
                                            {new Date().toLocaleDateString([], { day: '2-digit', month: 'short' })}
                                        </span>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                <div className="glass p-8 rounded-3xl">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Bell className="text-violet-400" size={20} />
                        Recent Logs
                    </h2>
                    <div className="flex flex-col gap-2 max-h-[400px] overflow-y-auto">
                        {logs.length === 0 ? (
                            <p className="text-slate-500 italic p-4">No recent interaction logs</p>
                        ) : (
                            logs.map((log, i) => (
                                <ActivityItem key={i} title={log.transcript || log.type} time={log.timestamp} status={log.status} />
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
