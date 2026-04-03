import React, { useEffect, useRef, useState } from 'react';
import { List } from 'react-virtualized';
import type { ListRowProps } from 'react-virtualized';
import { useStore } from '../store';
import { useUser } from '@clerk/clerk-react';
import posthog from 'posthog-js';

interface DramaPost {
  id: string;
  content: string;
  emotion: string;
  likes: number;
  timestamp: number;
  liked?: boolean;
}

const Feed: React.FC = () => {
  const { user } = useUser();
  const { posts, addPost, updateLike } = useStore();
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const eventSourceRef = useRef<EventSource | null>(null);

  useEffect(() => {
    // 建立 SSE 连接
    const nodeBackendUrl = import.meta.env.VITE_NODE_BACKEND_URL || 'http://localhost:3001';
    eventSourceRef.current = new EventSource(`${nodeBackendUrl}/api/drama/stream`);

    eventSourceRef.current.onmessage = (event) => {
      try {
        const newPost = JSON.parse(event.data) as DramaPost;
        addPost(newPost);
        // 跟踪新帖子
        posthog.capture('new_post_received', {
          emotion: newPost.emotion,
          post_id: newPost.id,
        });
      } catch (error) {
        console.error('Error parsing SSE message:', error);
        // 跟踪错误
        posthog.capture('sse_error', {
          error: (error as Error).message,
        });
      }
    };

    eventSourceRef.current.onerror = (error) => {
      console.error('SSE connection error:', error);
      eventSourceRef.current?.close();
      // 跟踪错误
      posthog.capture('sse_connection_error', {
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    };

    return () => {
      eventSourceRef.current?.close();
    };
  }, [addPost]);

  const handleLike = async (id: string) => {
    if (likedPosts.has(id)) {
      return;
    }

    try {
      const javaBackendUrl = import.meta.env.VITE_JAVA_BACKEND_URL || 'http://localhost:8080';
      const response = await fetch(`${javaBackendUrl}/api/likes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ postId: id, userId: user?.id || 'anonymous' }),
      });

      if (response.ok) {
        updateLike(id);
        setLikedPosts(prev => new Set(prev).add(id));
        // 跟踪点赞行为
        posthog.capture('post_liked', {
          post_id: id,
          user_id: user?.id || 'anonymous',
        });
      }
    } catch (error) {
      console.error('Error liking post:', error);
      // 跟踪错误
      posthog.capture('like_error', {
        error: (error as Error).message,
        post_id: id,
        user_id: user?.id || 'anonymous',
      });
    }
  };

  const rowRenderer = ({ index, key, style }: ListRowProps) => {
    const post = posts[index];
    if (!post) return null;

    const isLiked = likedPosts.has(post.id);

    return (
      <div 
        key={key} 
        style={style} 
        className="story-card"
      >
        <div className="story-header">
          <span className={`tag tag-${post.emotion}`}>
            {getEmotionText(post.emotion)}
          </span>
          <span className="text-sm text-light">
            {formatTime(post.timestamp)}
          </span>
        </div>
        <div className="story-content">
          {post.content}
        </div>
        <div className="story-footer">
          <button 
            onClick={() => handleLike(post.id)}
            className={`like-button ${isLiked ? 'liked' : ''}`}
            disabled={isLiked}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill={isLiked ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {post.likes + (isLiked ? 1 : 0)}
          </button>
        </div>
      </div>
    );
  };

  const getEmotionText = (emotion: string) => {
    switch (emotion) {
      case 'exciting':
        return '激动人心';
      case 'surprising':
        return '出人意料';
      case 'heartwarming':
        return '温暖人心';
      case 'shocking':
        return '震惊不已';
      default:
        return '未知情绪';
    }
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) {
      return '刚刚';
    } else if (minutes < 60) {
      return `${minutes}分钟前`;
    } else if (hours < 24) {
      return `${hours}小时前`;
    } else if (days < 7) {
      return `${days}天前`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="container">
      <div className="header">
        <p>实时抓马故事，无限下拉流</p>
      </div>
      <div className="card-container">
        {posts.length === 0 ? (
          <div className="empty-state">
            <p>正在加载精彩故事...</p>
          </div>
        ) : (
          <List
            width={window.innerWidth - 48}
            height={window.innerHeight - 250}
            rowCount={posts.length}
            rowHeight={180}
            rowRenderer={rowRenderer}
            overscanRowCount={5}
            className="list-container"
          />
        )}
      </div>
    </div>
  );
};

export default Feed;
