import React, { useEffect, useRef } from 'react';
import { List } from 'react-virtualized';
import type { ListRowProps } from 'react-virtualized';
import { useStore } from '../store';

interface DramaPost {
  id: string;
  content: string;
  emotion: string;
  likes: number;
  timestamp: number;
}

const Feed: React.FC = () => {
  const { posts, addPost, updateLike } = useStore();
  const eventSourceRef = useRef<EventSource | null>(null);

  useEffect(() => {
    // 建立 SSE 连接
    const nodeBackendUrl = import.meta.env.VITE_NODE_BACKEND_URL || 'http://localhost:3001';
    eventSourceRef.current = new EventSource(`${nodeBackendUrl}/api/drama/stream`);

    eventSourceRef.current.onmessage = (event) => {
      try {
        const newPost = JSON.parse(event.data) as DramaPost;
        addPost(newPost);
      } catch (error) {
        console.error('Error parsing SSE message:', error);
      }
    };

    eventSourceRef.current.onerror = (error) => {
      console.error('SSE connection error:', error);
      eventSourceRef.current?.close();
    };

    return () => {
      eventSourceRef.current?.close();
    };
  }, [addPost]);

  const handleLike = async (id: string) => {
    try {
      const javaBackendUrl = import.meta.env.VITE_JAVA_BACKEND_URL || 'http://localhost:8080';
      const response = await fetch(`${javaBackendUrl}/api/likes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ postId: id }),
      });

      if (response.ok) {
        updateLike(id);
      }
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const rowRenderer = ({ index, key, style }: ListRowProps) => {
    const post = posts[index];
    if (!post) return null;

    return (
      <div 
        key={key} 
        style={style} 
        className="bg-white p-4 mb-2 rounded-lg shadow-sm border border-gray-100"
      >
        <div className="flex items-center justify-between mb-2">
          <span className={`text-sm font-medium px-2 py-1 rounded-full ${getEmotionClass(post.emotion)}`}>
            {post.emotion}
          </span>
          <span className="text-xs text-gray-500">
            {new Date(post.timestamp).toLocaleTimeString()}
          </span>
        </div>
        <p className="text-gray-800 mb-3">{post.content}</p>
        <div className="flex items-center">
          <button 
            onClick={() => handleLike(post.id)}
            className="flex items-center text-gray-500 hover:text-blue-500 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {post.likes}
          </button>
        </div>
      </div>
    );
  };

  const getEmotionClass = (emotion: string) => {
    switch (emotion) {
      case 'exciting':
        return 'bg-red-100 text-red-600';
      case 'surprising':
        return 'bg-purple-100 text-purple-600';
      case 'heartwarming':
        return 'bg-pink-100 text-pink-600';
      case 'shocking':
        return 'bg-orange-100 text-orange-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">DramaScroll AI</h1>
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <h2 className="text-xl font-semibold mb-2 text-gray-700">实时抓马故事</h2>
        <p className="text-gray-500">下拉刷新获取更多精彩内容</p>
      </div>
      <div className="h-[80vh]">
        <List
          width={window.innerWidth - 32}
          height={window.innerHeight - 200}
          rowCount={posts.length}
          rowHeight={180}
          rowRenderer={rowRenderer}
          overscanRowCount={5}
        />
      </div>
    </div>
  );
};

export default Feed;
