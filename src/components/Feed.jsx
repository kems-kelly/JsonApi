import React, { useEffect, useState } from 'react';
import { getPosts, getUsers } from '../api';
import PostCard from './PostCard';
import '../styles/Feed.css';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postsData, usersData] = await Promise.all([
          getPosts(),
          getUsers()
        ]);
        setPosts(postsData);
        setUsers(usersData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="header">
        <h1>Global Feed</h1>
        <p>Discover the latest stories from our community.</p>
      </div>
      
      <div className="post-list">
        {posts.map(post => {
          const author = users.find(u => u.id === post.userId);
          return <PostCard key={post.id} post={post} user={author} />;
        })}
      </div>
    </div>
  );
};

export default Feed;
