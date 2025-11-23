import React, { useState } from 'react';
import Card from './Card';
import InputGroup from './InputGroup';
import SelectGroup from './SelectGroup';
import Modal from './Modal';
import { CrawlerConfig, CrawlerStatus } from '../types';

const GlobeIcon = ({ className = "h-5 w-5 text-gray-400" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.722 16.545l.005.005a2 2 0 01-2.9-2.9l.005.005a2 2 0 012.9 2.9zM12 21a9 9 0 100-18 9 9 0 000 18z" />
    </svg>
);

const CodeIcon = ({ className = "h-5 w-5 text-gray-400" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
);

interface BotsViewProps {
    config: CrawlerConfig;
    onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSelectChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    onSave: () => void;
    showToast: (message: string) => void;
}

const BotsView: React.FC<BotsViewProps> = ({ config, onInputChange, onSelectChange, onSave, showToast }) => {
    const [previewUrl, setPreviewUrl] = useState('https://example.com/news');
    const [previewResults, setPreviewResults] = useState<string[]>([]);
    const [isPreviewLoading, setIsPreviewLoading] = useState(false);
    
    // Modal State
    const [modalState, setModalState] = useState<{
        isOpen: boolean;
        type: 'ip' | 'ua';
        content: string;
    }>({
        isOpen: false,
        type: 'ip',
        content: ''
    });
    const [isSavingNetwork, setIsSavingNetwork] = useState(false);

    const handlePreview = () => {
        if (!previewUrl) {
            showToast("Please enter a URL to preview.");
            return;
        }
        setIsPreviewLoading(true);
        console.log(`Simulating crawl on ${previewUrl} with selector '${config.linkSelector}'`);
        
        // Simulate API call
        setTimeout(() => {
            const mockResults = [
                `${previewUrl}/article-1`,
                `${previewUrl}/article-2`,
                `${previewUrl}/article-3`,
                `${previewUrl}/special-report`,
            ];
            setPreviewResults(mockResults);
            setIsPreviewLoading(false);
            showToast("Preview crawl completed!");
        }, 1500);
    };

    const openNetworkModal = (type: 'ip' | 'ua') => {
        setModalState({
            isOpen: true,
            type,
            content: '' 
        });
    };

    const closeNetworkModal = () => {
        setModalState(prev => ({ ...prev, isOpen: false }));
    };

    const handleNetworkSave = async () => {
        const lines = modalState.content.split('\n').map(l => l.trim()).filter(l => l.length > 0);
        
        if (lines.length === 0) {
            showToast("Please enter at least one item.");
            return;
        }

        setIsSavingNetwork(true);
        const endpoint = modalState.type === 'ip' ? '/admin/api/network/fake-ips' : '/admin/api/network/user-agents';
        
        // Mock API Call
        console.log(`POST ${endpoint}`, lines);
        
        setTimeout(() => {
            setIsSavingNetwork(false);
            showToast(`Successfully imported ${lines.length} ${modalState.type === 'ip' ? 'IPs' : 'User Agents'}`);
            closeNetworkModal();
        }, 1000);
    };

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                {/* Left Column for settings */}
                <div className="lg:col-span-3 space-y-6">
                    <Card title="Source Crawler">
                        <InputGroup label="Domain" name="domain" value={config.domain} onChange={onInputChange} placeholder="https://example.com" icon={<GlobeIcon />} />
                        <InputGroup label="Path" name="path" value={config.path} onChange={onInputChange} placeholder="/articles" />
                        <InputGroup label="Category" name="category" value={config.category} onChange={onInputChange} placeholder="Technology" />
                        <InputGroup label="Link Selector" name="linkSelector" value={config.linkSelector} onChange={onInputChange} placeholder="a.post-link" icon={<CodeIcon />} />
                    </Card>

                    <Card title="Content Crawler">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputGroup label="Title Selector" name="titleSelector" value={config.titleSelector} onChange={onInputChange} placeholder="h1.entry-title" />
                            <InputGroup label="Description Selector" name="descriptionSelector" value={config.descriptionSelector} onChange={onInputChange} placeholder="meta[name=description]" />
                            <InputGroup label="Content Selector" name="contentSelector" value={config.contentSelector} onChange={onInputChange} placeholder=".post-content p" />
                            <InputGroup label="Removal Selector" name="removalSelector" value={config.removalSelector} onChange={onInputChange} placeholder=".ads, .comments" />
                        </div>
                    </Card>
                </div>

                {/* Right Column for controls and preview */}
                <div className="lg:col-span-2 space-y-6">
                     <Card title="Link Crawler Preview">
                        <InputGroup label="URL to Scan" name="previewUrl" value={previewUrl} onChange={(e) => setPreviewUrl(e.target.value)} placeholder="https://example.com/news" icon={<GlobeIcon />} />
                        <p className="text-xs text-gray-500 mt-2">
                            Using selector: <code className="bg-gray-100 rounded px-1 py-0.5 text-gray-600 font-mono">{config.linkSelector}</code>
                        </p>
                         <button onClick={handlePreview} disabled={isPreviewLoading} className="w-full mt-4 btn-secondary">
                            {isPreviewLoading ? (
                                <svg className="animate-spin h-5 w-5 text-gray-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            )}
                            <span>{isPreviewLoading ? 'Scanning...' : 'Run Preview'}</span>
                        </button>
                        {previewResults.length > 0 && (
                            <div className="mt-4 border-t border-gray-200 pt-4">
                                <h4 className="font-semibold text-gray-600 mb-2">Found Links:</h4>
                                <ul className="bg-gray-50 rounded-md p-3 space-y-2 max-h-48 overflow-y-auto">
                                    {previewResults.map((link, index) => (
                                        <li key={index} className="text-sm text-gray-600 truncate hover:text-gray-500 transition-colors">
                                            <a href={link} target="_blank" rel="noopener noreferrer">{link}</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                     </Card>
                     <Card title="Crawler Control">
                        <div className="grid grid-cols-1 gap-6 items-end">
                                <SelectGroup label="Status" name="status" value={config.status} onChange={onSelectChange}>
                                {Object.values(CrawlerStatus).map(status => (
                                    <option key={status} value={status}>{status}</option>
                                ))}
                            </SelectGroup>
                            
                            <div className="space-y-3">
                                <label className="block text-sm font-medium text-gray-600">
                                    Bot IP & User-Agent Management
                                </label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <button onClick={() => openNetworkModal('ip')} className="btn-secondary justify-center text-sm">
                                        Change IP Address
                                    </button>
                                     <button onClick={() => openNetworkModal('ua')} className="btn-secondary justify-center text-sm">
                                        Import User Agents
                                    </button>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
            <div className="pt-6 border-t border-gray-200 flex justify-end">
                <button onClick={onSave} className="btn-primary">
                    <span>Save Configuration</span>
                </button>
            </div>

            {/* Network Configuration Modal */}
            <Modal
                isOpen={modalState.isOpen}
                onClose={closeNetworkModal}
                title={modalState.type === 'ip' ? 'Import Fake IPs' : 'Import User Agents'}
            >
                <div className="space-y-4">
                    <p className="text-sm text-gray-500">
                        Paste your list of {modalState.type === 'ip' ? 'IP addresses' : 'User Agent strings'} below. One entry per line.
                    </p>
                    <textarea
                        className="w-full h-48 p-3 bg-gray-50 border border-gray-300/80 rounded-lg focus:ring-2 focus:ring-gray-800 focus:border-transparent focus:outline-none font-mono text-xs text-gray-700 resize-none"
                        placeholder={modalState.type === 'ip' ? "192.168.1.1\n10.0.0.1" : "Mozilla/5.0 (Windows NT 10.0; Win64; x64)...\ncurl/7.64.1..."}
                        value={modalState.content}
                        onChange={(e) => setModalState(prev => ({ ...prev, content: e.target.value }))}
                    />
                    <div className="flex justify-end space-x-3 pt-2">
                        <button onClick={closeNetworkModal} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors">
                            Cancel
                        </button>
                        <button 
                            onClick={handleNetworkSave} 
                            disabled={isSavingNetwork}
                            className="btn-primary py-2 px-4 text-sm"
                        >
                             {isSavingNetwork ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Saving...
                                </>
                            ) : 'Import List'}
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default BotsView;