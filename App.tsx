
import React, { useState, useCallback } from 'react';
import { Platform, ScheduledPost } from './types';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TrendsView from './components/TrendsView';
import AddContentModal from './components/AddContentModal';

// Initial mock data
const initialPosts: ScheduledPost[] = [
  {
    id: '1',
    videoUrl: 'https://example.com/video1.mp4',
    title: 'My First Automated Post!',
    platforms: [Platform.YouTube, Platform.TikTok],
    scheduledTime: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day from now
    thumbnailUrl: 'https://picsum.photos/seed/post1/400/300',
  },
  {
    id: '2',
    videoUrl: 'https://example.com/video2.mp4',
    title: 'React Tutorial Part 1',
    platforms: [Platform.YouTube],
    scheduledTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    thumbnailUrl: 'https://picsum.photos/seed/post2/400/300',
  },
];

type View = 'dashboard' | 'trends';

const App: React.FC = () => {
  const [posts, setPosts] = useState<ScheduledPost[]>(initialPosts);
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddPost = useCallback((newPostData: Omit<ScheduledPost, 'id' | 'thumbnailUrl'>) => {
    const newPost: ScheduledPost = {
      ...newPostData,
      id: new Date().toISOString(), // simple unique id
      thumbnailUrl: `https://picsum.photos/seed/${new Date().getTime()}/400/300`,
    };
    setPosts(prevPosts => [...prevPosts, newPost].sort((a, b) => a.scheduledTime.getTime() - b.scheduledTime.getTime()));
  }, []);

  const renderActiveView = () => {
    switch (activeView) {
      case 'trends':
        return <TrendsView />;
      case 'dashboard':
      default:
        return <Dashboard posts={posts} />;
    }
  };

  return (
    <div className="min-h-screen bg-primary font-sans">
      <Header 
        activeView={activeView} 
        setActiveView={setActiveView} 
        onAddContent={() => setIsModalOpen(true)} 
      />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8">
        {renderActiveView()}
      </main>
      <AddContentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddPost={handleAddPost}
      />
    </div>
  );
};

export default App;
