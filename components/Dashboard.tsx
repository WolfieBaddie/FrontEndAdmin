import React, { useState, useMemo } from 'react';
import Card from './Card';
import NewsSlider from './NewsSlider';
import SchedulerCard from './SchedulerCard';

// --- MOCK DATA ---
const mockNewsData = [
    { id: 1, title: 'AI predicts stock market trends with 80% accuracy', description: 'A new AI model from a leading tech firm shows remarkable precision in financial forecasting.', imageUrl: 'https://images.unsplash.com/photo-1620712943543-26fc76334447?w=300&q=80', source: 'TechCrunch', category: 'Technology', fetchedAt: new Date(Date.now() - 3600 * 1000 * 1) },
    { id: 2, title: 'Global business summit focuses on sustainable growth', description: 'Leaders from around the world convene to discuss green initiatives and economic stability.', imageUrl: 'https://images.unsplash.com/photo-1462899006636-339e08d1844e?w=300&q=80', source: 'Reuters', category: 'Business', fetchedAt: new Date(Date.now() - 3600 * 1000 * 2) },
    { id: 3, title: 'Quantum computing breakthrough could change medicine', description: 'Scientists have successfully used a quantum computer to simulate molecular interactions for drug discovery.', imageUrl: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=300&q=80', source: 'Wired', category: 'Technology', fetchedAt: new Date(Date.now() - 3600 * 1000 * 3) },
    { id: 4, title: 'Underdog team wins championship in stunning upset', description: 'The Tigers clinch the title in the final seconds of a nail-biting game.', imageUrl: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=300&q=80', source: 'ESPN', category: 'Sports', fetchedAt: new Date(Date.now() - 3600 * 1000 * 5) },
    { id: 5, title: 'E-commerce giant to acquire streaming service', description: 'The multi-billion dollar deal is set to reshape the digital entertainment landscape.', imageUrl: 'https://images.unsplash.com/photo-1556740738-b6a63e2775d2?w=300&q=80', source: 'Bloomberg', category: 'Business', fetchedAt: new Date(Date.now() - 3600 * 1000 * 8) },
];
// --- END MOCK DATA ---

const FilterIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
    </svg>
);


interface StatCardProps {
    title: string;
    value: string;
    bgColor: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, bgColor }) => (
    <div className={`card border-none shadow-none relative overflow-hidden ${bgColor}`}>
        <p className="text-sm font-medium text-gray-600 truncate">{title}</p>
        <p className="mt-1 text-3xl font-bold text-gray-900">{value}</p>
    </div>
);

const Dashboard: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [sourceFilter, setSourceFilter] = useState('all');
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [sortOrder, setSortOrder] = useState('newest');

    const sources = useMemo(() => ['all', ...Array.from(new Set(mockNewsData.map(item => item.source)))], []);
    const categories = useMemo(() => ['all', ...Array.from(new Set(mockNewsData.map(item => item.category)))], []);

    const filteredAndSortedNews = useMemo(() => {
        let news = mockNewsData
            .filter(item => item.title.toLowerCase().includes(searchTerm.toLowerCase()))
            .filter(item => sourceFilter === 'all' || item.source === sourceFilter)
            .filter(item => categoryFilter === 'all' || item.category === categoryFilter);

        news.sort((a, b) => {
            if (sortOrder === 'newest') {
                return b.fetchedAt.getTime() - a.fetchedAt.getTime();
            } else {
                return a.fetchedAt.getTime() - b.fetchedAt.getTime();
            }
        });

        return news;
    }, [searchTerm, sourceFilter, categoryFilter, sortOrder]);

    const newsByCategory = useMemo(() => {
        return filteredAndSortedNews.reduce((acc, item) => {
            const category = item.category;
            if (!acc[category]) {
                acc[category] = [];
            }
            acc[category].push(item);
            return acc;
        }, {} as Record<string, typeof mockNewsData>);
    }, [filteredAndSortedNews]);


    return (
        <div className="space-y-8">
            {/* Statistics Section */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard title="Running Bots" value="8" bgColor="bg-gray-200/50" />
                <StatCard title="Pages Crawled (24h)" value="1,287" bgColor="bg-yellow-100/60" />
                <StatCard title="News Found (24h)" value="342" bgColor="bg-rose-100/60" />
                <StatCard title="Avg. Run Time" value="2.5 min" bgColor="bg-cyan-100/60" />
            </div>
            
            <SchedulerCard />

            {/* News Feed Section */}
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold text-gray-800">Latest Fetched News</h2>
                    <div className="relative">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search..."
                            className="input-field pl-4 pr-10 py-2"
                        />
                         <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        </div>
                    </div>
                </div>

                {/* Filter Bar */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div>
                         <label htmlFor="source" className="block text-sm font-medium text-gray-600 mb-2">
                            Source
                        </label>
                         <select id="source" value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)} className="input-field">
                            {sources.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                        </select>
                    </div>
                     <div>
                         <label htmlFor="category" className="block text-sm font-medium text-gray-600 mb-2">
                            Category
                        </label>
                         <select id="category" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="input-field">
                            {categories.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
                        </select>
                    </div>
                    <div>
                         <label htmlFor="sort" className="block text-sm font-medium text-gray-600 mb-2">
                            Sort By
                        </label>
                         <select id="sort" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className="input-field">
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                        </select>
                    </div>
                </div>

                {/* News Sliders */}
                <div className="space-y-8">
                     {Object.keys(newsByCategory).length > 0 ? (
                        Object.entries(newsByCategory).map(([category, newsItems]) => (
                            <NewsSlider key={category} category={category} newsItems={newsItems} />
                        ))
                    ) : (
                        <div className="text-center py-12">
                            <h3 className="text-xl font-semibold text-gray-500">No News Found</h3>
                            <p className="mt-2 text-gray-400">Try adjusting your filters.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;