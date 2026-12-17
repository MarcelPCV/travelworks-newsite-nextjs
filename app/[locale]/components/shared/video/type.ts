import { ReactNode } from 'react';

export type YoutubeVideoModel = {
  blockType: 'YoutubeVideo';
  heading?: ReactNode;
  videoId?: string;
  channelLabel?: string;
  loading?: 'eager' | 'lazy';
  className?: string;
  description?: ReactNode;
};
