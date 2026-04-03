import { create } from 'zustand';

interface DramaPost {
  id: string;
  content: string;
  emotion: string;
  likes: number;
  timestamp: number;
}

interface Store {
  posts: DramaPost[];
  addPost: (post: DramaPost) => void;
  updateLike: (postId: string) => void;
}

export const useStore = create<Store>((set) => ({
  posts: [],
  addPost: (post) => set((state) => ({
    posts: [post, ...state.posts]
  })),
  updateLike: (postId) => set((state) => ({
    posts: state.posts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.likes + 1 }
        : post
    )
  }))
}));
