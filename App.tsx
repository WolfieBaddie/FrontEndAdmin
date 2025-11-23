import React, { useState, useCallback, useEffect } from 'react';
import Toast from './components/Toast';
import Sidebar from './components/Navbar';
import Dashboard from './components/Dashboard';
import BotsView from './components/BotsView';
import ContentsView from './components/ContentsView';
import CategoriesView from './components/CategoriesView';
import LogsView from './components/LogsView';
import { CrawlerConfig, CrawlerStatus } from './types';

const Placeholder = ({ title }: { title: string }) => (
    <div className="flex items-center justify-center h-96">
        <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-400">{title}</h2>
            <p className="mt-2 text-gray-400">This section is under construction.</p>
        </div>
    </div>
);

const App: React.FC = () => {
    const [config, setConfig] = useState<CrawlerConfig>({
        domain: 'https://example.com',
        path: '/news',
        category: 'Tech',
        linkSelector: 'a.article-link',
        titleSelector: 'h1.article-title',
        descriptionSelector: 'p.article-summary',
        contentSelector: 'div.article-body',
        removalSelector: 'div.ads, script',
        status: CrawlerStatus.ACTIVE,
    });
    
    const [toast, setToast] = useState<{ message: string; show: boolean }>({ message: '', show: false });
    const [activeView, setActiveView] = useState('dashboard');

    const showToast = (message: string) => {
        setToast({ message, show: true });
    };

    useEffect(() => {
        if (toast.show) {
            const timer = setTimeout(() => {
                setToast({ message: '', show: false });
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [toast.show]);

    const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setConfig(prev => ({ ...prev, [name]: value }));
    }, []);

    const handleSelectChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setConfig(prev => ({ ...prev, [name]: value as CrawlerStatus }));
    }, []);

    const handleSave = () => {
        console.log('Saving configuration:', config);
        showToast('Configuration saved successfully!');
    };
    
    const viewTitles: { [key: string]: string } = {
        dashboard: 'Dashboard',
        contents: 'Content Management',
        categories: 'Categories Management',
        bots: 'Crawler Bots',
        logs: 'Crawler Logs',
        teams: 'Teams',
        billing: 'Plans & Billing',
    };

    const renderContent = () => {
        switch(activeView) {
            case 'dashboard':
                return <Dashboard />;
            case 'contents':
                return <ContentsView />;
            case 'categories':
                return <CategoriesView />;
            case 'logs':
                return <LogsView />;
            case 'teams':
                return <Placeholder title="Teams Management" />;
            case 'billing':
                return <Placeholder title="Plans & Billing" />;
            case 'bots':
                return (
                    <BotsView 
                        config={config}
                        onInputChange={handleInputChange}
                        onSelectChange={handleSelectChange}
                        onSave={handleSave}
                        showToast={showToast}
                    />
                );
            default:
                return <Dashboard />;
        }
    };

    return (
        <div className="flex min-h-screen bg-[#F7F7F8] text-gray-800 font-sans">
            <Sidebar activeView={activeView} setActiveView={setActiveView} />
            
            <main className="flex-1 p-4 sm:p-6 lg:p-8">
                <div className="w-full bg-white rounded-3xl shadow-sm p-6 lg:p-8">
                    <h1 className="text-2xl font-bold text-gray-800 mb-8">{viewTitles[activeView] || 'Dashboard'}</h1>
                    
                    <div>
                        {renderContent()}
                    </div>
                </div>
            </main>

            <Toast message={toast.message} show={toast.show} onClose={() => setToast(prev => ({ ...prev, show: false }))} />
        </div>
    );
};

export default App;