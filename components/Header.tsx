
import React from 'react';
import { PlusIcon, ChartBarIcon, BoltIcon } from './Icons';

type View = 'dashboard' | 'trends';

interface HeaderProps {
    activeView: View;
    setActiveView: (view: View) => void;
    onAddContent: () => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, setActiveView, onAddContent }) => {
    const navItemClasses = "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors";
    const activeClasses = "bg-accent text-primary";
    const inactiveClasses = "text-text-secondary hover:bg-secondary hover:text-text-primary";

    return (
        <header className="bg-primary/80 backdrop-blur-sm sticky top-0 z-40 w-full border-b border-border-color">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-4">
                         <div className="flex-shrink-0 text-2xl font-bold text-text-primary">
                            CreatorFlow
                        </div>
                         <nav className="hidden md:flex md:items-center md:space-x-2">
                            <button 
                                onClick={() => setActiveView('dashboard')}
                                className={`${navItemClasses} ${activeView === 'dashboard' ? activeClasses : inactiveClasses}`}
                            >
                                <ChartBarIcon className="w-5 h-5"/>
                                Dashboard
                            </button>
                             <button 
                                onClick={() => setActiveView('trends')}
                                className={`${navItemClasses} ${activeView === 'trends' ? activeClasses : inactiveClasses}`}
                            >
                                <BoltIcon className="w-5 h-5"/>
                                Trends
                            </button>
                        </nav>
                    </div>
                    <div className="flex items-center">
                        <button
                            onClick={onAddContent}
                            className="flex items-center gap-2 bg-accent text-primary font-bold px-4 py-2 rounded-lg hover:bg-accent-hover transition-colors shadow-md"
                        >
                            <PlusIcon className="w-5 h-5" />
                            <span className="hidden sm:inline">Add Content</span>
                        </button>
                    </div>
                </div>
            </div>
            {/* Mobile Navigation */}
            <div className="md:hidden border-t border-border-color">
                 <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex justify-around">
                     <button 
                        onClick={() => setActiveView('dashboard')}
                        className={`${navItemClasses} ${activeView === 'dashboard' ? activeClasses : inactiveClasses} w-full justify-center`}
                    >
                        <ChartBarIcon className="w-5 h-5"/>
                        Dashboard
                    </button>
                     <button 
                        onClick={() => setActiveView('trends')}
                        className={`${navItemClasses} ${activeView === 'trends' ? activeClasses : inactiveClasses} w-full justify-center`}
                    >
                        <BoltIcon className="w-5 h-5"/>
                        Trends
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
