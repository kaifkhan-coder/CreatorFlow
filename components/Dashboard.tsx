
import React from 'react';
import { ScheduledPost } from '../types';
import ScheduledPostCard from './ScheduledPostCard';

interface DashboardProps {
  posts: ScheduledPost[];
}

const Dashboard: React.FC<DashboardProps> = ({ posts }) => {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold text-text-primary mb-6">Scheduled Posts</h1>
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {posts.map(post => (
            <ScheduledPostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-secondary rounded-lg border-2 border-dashed border-border-color">
          <h2 className="text-xl font-medium text-text-primary">No Posts Scheduled</h2>
          <p className="text-text-secondary mt-2">Click "Add Content" to schedule your first post.</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
