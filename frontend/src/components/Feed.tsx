import React, { useEffect, useRef, useState } from 'react';
import { List } from 'react-virtualized';
import type { ListRowProps } from 'react-virtualized';
import { useStore } from '../store';

interface DramaPost {
  id: string;
  content: string;
  emotion: string;
  likes: number;
  timestamp: number;
  liked?: boolean;
}

const Feed: React.FC = () => {
  const { posts, addPost, updateLike } = useStore();
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const eventSourceRef = useRef<EventSource | null>(null);

  useEffect(() => {
    // 添加mock数据，确保页面能正常显示
    const mockPosts: DramaPost[] = [
      {
        id: '1',
        content: '刚刚在咖啡店遇到了我的偶像！他居然主动过来和我打招呼，还请我喝了一杯咖啡。我们聊了10分钟，他给了我很多鼓励的话，甚至还邀请我去看他的下一场演唱会。今天真是太激动了！',
        emotion: 'exciting',
        likes: 128,
        timestamp: Date.now() - 3600000
      },
      {
        id: '2',
        content: '今天收到了一个神秘包裹，打开一看是我去年丢失的钱包！里面的现金和证件都完好无损，还有一张纸条写着："找到它的时候觉得你一定很着急，希望能物归原主。" 这个世界还是有很多好人的。',
        emotion: 'surprising',
        likes: 89,
        timestamp: Date.now() - 7200000
      },
      {
        id: '3',
        content: '下班回家的路上，看到一个小男孩在路边哭，原来他和妈妈走散了。我陪他等了半小时，终于看到他妈妈焦急地找来。母子重逢的那一刻，小男孩扑进妈妈怀里，妈妈感激地握住我的手，那一刻我的心里特别温暖。',
        emotion: 'heartwarming',
        likes: 203,
        timestamp: Date.now() - 10800000
      },
      {
        id: '4',
        content: '今天在超市购物时，突然听到有人喊"抓小偷！" 我转头一看，一个男人正拿着偷来的东西往外跑。我毫不犹豫地追了上去，没想到居然追上了他，还把东西夺了回来。周围的人都为我鼓掌，我自己都不敢相信我能做到。',
        emotion: 'shocking',
        likes: 156,
        timestamp: Date.now() - 14400000
      },
      {
        id: '5',
        content: '今天是我生日，原本以为没有人记得，结果下班后同事们给了我一个大大的惊喜派对。他们准备了我最喜欢的蛋糕，还送了我很多贴心的礼物。真的很感动，有这样的同事真好！',
        emotion: 'heartwarming',
        likes: 92,
        timestamp: Date.now() - 18000000
      }
    ];

    // 添加mock数据到store
    mockPosts.forEach(post => addPost(post));

    // 建立 SSE 连接
    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://hhfuxmqnrzgygmqakrvp.supabase.co';
      eventSourceRef.current = new EventSource(`${supabaseUrl}/functions/v1/dramascroll/api/drama/stream`);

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
    } catch (error) {
      console.error('Error setting up SSE connection:', error);
      // SSE连接失败时，使用mock数据
    }

    return () => {
      eventSourceRef.current?.close();
    };
  }, [addPost]);

  const handleLike = async (id: string) => {
    if (likedPosts.has(id)) {
      return;
    }

    try {
      // 本地处理点赞，因为Edge Function还没有实现点赞功能
      updateLike(id);
      setLikedPosts(prev => new Set(prev).add(id));
    } catch (error) {
      console.error('Error liking post:', error);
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

  // 响应式处理
  const [listWidth, setListWidth] = useState<number>(window.innerWidth - 48);
  const [listHeight, setListHeight] = useState<number>(window.innerHeight - 250);
  const [rowHeight, setRowHeight] = useState<number>(180);

  useEffect(() => {
    const handleResize = () => {
      // 计算响应式宽度和高度
      const width = window.innerWidth - (window.innerWidth < 768 ? 32 : 48);
      const height = window.innerHeight - (window.innerHeight < 768 ? 200 : 250);
      const heightPerRow = window.innerWidth < 768 ? 200 : 180;
      
      setListWidth(width);
      setListHeight(height);
      setRowHeight(heightPerRow);
    };

    // 初始计算
    handleResize();
    
    // 监听窗口大小变化
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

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
            width={listWidth}
            height={listHeight}
            rowCount={posts.length}
            rowHeight={rowHeight}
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
