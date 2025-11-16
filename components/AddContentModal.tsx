
import React, { useState } from 'react';
import { Platform, ScheduledPost } from '../types';
import { YouTubeIcon, TikTokIcon } from './Icons';

interface AddContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPost: (post: Omit<ScheduledPost, 'id' | 'thumbnailUrl'>) => void;
}

const AddContentModal: React.FC<AddContentModalProps> = ({ isOpen, onClose, onAddPost }) => {
  const [videoUrl, setVideoUrl] = useState('');
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [scheduledTime, setScheduledTime] = useState('');

  const handlePlatformToggle = (platform: Platform) => {
    setPlatforms(prev =>
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoUrl || platforms.length === 0 || !scheduledTime) {
      alert('Please fill all fields.');
      return;
    }
    const title = `Post from URL: ...${videoUrl.slice(-20)}`; // Simple title generation
    onAddPost({
      videoUrl,
      title,
      platforms,
      scheduledTime: new Date(scheduledTime),
    });
    // Reset form and close
    setVideoUrl('');
    setPlatforms([]);
    setScheduledTime('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition-opacity duration-300 ease-in-out">
      <div className="bg-secondary rounded-xl shadow-2xl p-8 w-full max-w-lg transform transition-all duration-300 ease-in-out scale-95 hover:scale-100">
        <h2 className="text-2xl font-bold mb-6 text-text-primary">Schedule New Content</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="videoUrl" className="block text-sm font-medium text-text-secondary mb-2">Video URL</label>
            <input
              type="url"
              id="videoUrl"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://example.com/video.mp4"
              className="w-full bg-primary border border-border-color rounded-md px-3 py-2 text-text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-text-secondary mb-2">Platforms</label>
            <div className="flex gap-4">
              <button type="button" onClick={() => handlePlatformToggle(Platform.YouTube)} className={`flex items-center gap-2 px-4 py-2 rounded-md border-2 transition-all ${platforms.includes(Platform.YouTube) ? 'bg-red-600 border-red-500 text-white' : 'bg-secondary border-border-color hover:border-accent'}`}>
                <YouTubeIcon className="w-6 h-6" /> YouTube
              </button>
              <button type="button" onClick={() => handlePlatformToggle(Platform.TikTok)} className={`flex items-center gap-2 px-4 py-2 rounded-md border-2 transition-all ${platforms.includes(Platform.TikTok) ? 'bg-gradient-to-r from-pink-500 to-purple-500 border-transparent text-white' : 'bg-secondary border-border-color hover:border-accent'}`}>
                <TikTokIcon className="w-5 h-5" /> TikTok
              </button>
            </div>
          </div>
          <div className="mb-8">
            <label htmlFor="scheduledTime" className="block text-sm font-medium text-text-secondary mb-2">Schedule Time</label>
            <input
              type="datetime-local"
              id="scheduledTime"
              value={scheduledTime}
              onChange={(e) => setScheduledTime(e.target.value)}
              className="w-full bg-primary border border-border-color rounded-md px-3 py-2 text-text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none"
              required
            />
          </div>
          <div className="flex justify-end gap-4">
            <button type="button" onClick={onClose} className="px-6 py-2 rounded-md bg-secondary border border-border-color text-text-primary hover:bg-border-color transition-colors">Cancel</button>
            <button type="submit" className="px-6 py-2 rounded-md bg-accent text-primary font-bold hover:bg-accent-hover transition-colors">Schedule Post</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddContentModal;
