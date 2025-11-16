
export enum Platform {
  YouTube = 'YouTube',
  TikTok = 'TikTok',
}

export interface ScheduledPost {
  id: string;
  videoUrl: string;
  title: string;
  platforms: Platform[];
  scheduledTime: Date;
  thumbnailUrl: string;
}

export interface Trend {
  title: string;
  description: string;
}
