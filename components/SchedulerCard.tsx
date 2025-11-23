import React, { useState } from 'react';
import Card from './Card';

const SchedulerCard: React.FC = () => {
    const [scheduleMode, setScheduleMode] = useState<'manual' | 'auto'>('auto');
    const [interval, setInterval] = useState('1h');
    const [startTime, setStartTime] = useState('08:00');
    const [endTime, setEndTime] = useState('23:00');

    const handleRun = (type: string) => {
        console.log(`Requesting run for: ${type}`);
        // In a real app, this would trigger an API call
    };

    return (
        <Card title="Automatic Scheduling">
            <div className="space-y-6">
                {/* Mode Selection */}
                <div className="flex flex-col sm:flex-row sm:space-x-8 space-y-3 sm:space-y-0">
                    <label className="flex items-center space-x-3 cursor-pointer group select-none">
                        <input 
                            type="radio" 
                            name="schedule_mode" 
                            value="manual"
                            checked={scheduleMode === 'manual'} 
                            onChange={() => setScheduleMode('manual')}
                            className="radio"
                        />
                        <span className="text-gray-700 group-hover:text-gray-900 font-medium">Manual only</span>
                    </label>
                    <label className="flex items-center space-x-3 cursor-pointer group select-none">
                        <input 
                            type="radio" 
                            name="schedule_mode" 
                            value="auto"
                            checked={scheduleMode === 'auto'} 
                            onChange={() => setScheduleMode('auto')}
                            className="radio"
                        />
                        <span className="text-gray-700 group-hover:text-gray-900 font-medium">Automatic schedule</span>
                    </label>
                </div>

                {/* Auto Configuration */}
                {scheduleMode === 'auto' && (
                    <div className="bg-gray-50 rounded-xl p-5 border border-gray-200/60 grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">Run every</label>
                            <select 
                                value={interval} 
                                onChange={(e) => setInterval(e.target.value)}
                                className="input-field"
                            >
                                <option value="15m">15 minutes</option>
                                <option value="30m">30 minutes</option>
                                <option value="1h">1 hour</option>
                                <option value="3h">3 hours</option>
                                <option value="6h">6 hours</option>
                                <option value="24h">24 hours</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">Active between</label>
                            <div className="flex items-center space-x-3">
                                <input 
                                    type="time" 
                                    value={startTime} 
                                    onChange={(e) => setStartTime(e.target.value)}
                                    className="input-field" 
                                />
                                <span className="text-gray-400 text-sm font-medium">to</span>
                                <input 
                                    type="time" 
                                    value={endTime} 
                                    onChange={(e) => setEndTime(e.target.value)}
                                    className="input-field" 
                                />
                            </div>
                        </div>
                    </div>
                )}

                <div className="border-t border-gray-100 pt-5">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        {/* Info Stats */}
                        <div className="flex flex-col sm:flex-row sm:space-x-8 text-sm text-gray-500 space-y-2 sm:space-y-0">
                             <div className="flex items-center space-x-2">
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                <span>Last run: <span className="font-medium text-gray-900">10:32 23/11</span></span>
                             </div>
                             <div className="flex items-center space-x-2">
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                <span>Next run: <span className="font-medium text-gray-900">11:32 23/11</span></span>
                             </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                            <button 
                                onClick={() => handleRun('link')}
                                className="btn-secondary text-xs sm:text-sm px-4 py-2.5 whitespace-nowrap"
                            >
                                Run Link Crawler Now
                            </button>
                            <button 
                                onClick={() => handleRun('content')}
                                className="btn-secondary text-xs sm:text-sm px-4 py-2.5 whitespace-nowrap"
                            >
                                Run Content Crawler Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default SchedulerCard;