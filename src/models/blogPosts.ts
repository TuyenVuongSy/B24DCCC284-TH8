import { useState, useEffect } from 'react';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  thumbnail: string;
  tags: string[];
  author: string;
  createdAt: string;
  views: number;
  status: 'Draft' | 'Published';
}

export default () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [visible, setVisible] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [row, setRow] = useState<BlogPost | undefined>();

  useEffect(() => {
    const dataLocal = localStorage.getItem('blogPosts');
    if (dataLocal) {
      setPosts(JSON.parse(dataLocal));
    } else {
      // Mock data
      const mockData: BlogPost[] = [
        {
          id: '1',
          title: 'Giới thiệu về UmiJS',
          slug: 'gioi-thieu-umijs',
          summary: 'Tìm hiểu về framework UmiJS và cách nó giúp phát triển ứng dụng React nhanh chóng.',
          content: '## UmiJS là gì?\nUmiJS là một framework cực kỳ mạnh mẽ để xây dựng ứng dụng React...',
          thumbnail: 'https://gw.alipayobjects.com/zos/antfincdn/aPkFc8Sj7n/method-draw-image.svg',
          tags: ['React', 'UmiJS'],
          author: 'Admin',
          createdAt: new Date().toISOString(),
          views: 100,
          status: 'Published'
        },
        {
          id: '2',
          title: 'Học ReactJS cơ bản',
          slug: 'hoc-reactjs-co-ban',
          summary: 'Hướng dẫn cho người mới bắt đầu học ReactJS từ con số không.',
          content: '## ReactJS\nReact là một thư viện JavaScript để xây dựng giao diện người dùng.',
          thumbnail: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png',
          tags: ['React', 'JavaScript'],
          author: 'Admin',
          createdAt: new Date().toISOString(),
          views: 50,
          status: 'Published'
        }
      ];
      setPosts(mockData);
      localStorage.setItem('blogPosts', JSON.stringify(mockData));
    }
  }, []);

  const addPost = (post: BlogPost) => {
    const newPosts = [post, ...posts];
    setPosts(newPosts);
    localStorage.setItem('blogPosts', JSON.stringify(newPosts));
  };

  const updatePost = (id: string, updatedPost: BlogPost) => {
    const newPosts = posts.map(p => p.id === id ? updatedPost : p);
    setPosts(newPosts);
    localStorage.setItem('blogPosts', JSON.stringify(newPosts));
  };

  const deletePost = (id: string) => {
    const newPosts = posts.filter(p => p.id !== id);
    setPosts(newPosts);
    localStorage.setItem('blogPosts', JSON.stringify(newPosts));
  };

  const increaseView = (id: string) => {
    const newPosts = posts.map(p => {
      if (p.id === id) {
        return { ...p, views: p.views + 1 };
      }
      return p;
    });
    setPosts(newPosts);
    localStorage.setItem('blogPosts', JSON.stringify(newPosts));
  };

  return {
    posts,
    setPosts,
    addPost,
    updatePost,
    deletePost,
    increaseView,
    visible,
    setVisible,
    isEdit,
    setIsEdit,
    row,
    setRow,
  };
};
