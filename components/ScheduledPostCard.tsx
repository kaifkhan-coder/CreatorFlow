
import React from 'react';
import { ScheduledPost, Platform } from '../types';
import { YouTubeIcon, TikTokIcon, CalendarIcon } from './Icons';

interface ScheduledPostCardProps {
  post: ScheduledPost;
}

const PlatformIcon: React.FC<{ platform: Platform }> = ({ platform }) => {
  switch (platform) {
    case Platform.YouTube:
      return <YouTubeIcon className="w-6 h-6" />;
    case Platform.TikTok:
      return <TikTokIcon className="w-5 h-5" />;
    default:
      return null;
  }
};

const ScheduledPostCard: React.FC<ScheduledPostCardProps> = ({ post }) => {
  const formattedDate = post.scheduledTime.toLocaleString([], {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="bg-secondary rounded-lg overflow-hidden shadow-lg border border-border-color transform hover:-translate-y-1 transition-transform duration-300">
      <img src={post.thumbnailUrl} alt={post.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 text-text-primary truncate" title={post.title}>
          {post.title}
        </h3>
        <div className="flex items-center text-sm text-text-secondary mb-4">
          <CalendarIcon className="w-4 h-4 mr-2" />
          <span>{formattedDate}</span>
        </div>
        <div className="flex items-center gap-3">
          {post.platforms.map(platform => (
            <div key={platform} className="p-2 bg-primary rounded-full">
              <PlatformIcon platform={platform} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScheduledPostCard;
