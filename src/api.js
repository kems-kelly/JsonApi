import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://jsonplaceholder.typicode.com',
});

// Helper functions to fetch data
export const getPosts = async () => {
  const { data } = await api.get('/posts?_limit=10'); // Limiting to 10 for demo purposes
  return data;
};

export const getUsers = async () => {
  const { data } = await api.get('/users');
  return data;
};

export const getCommentsForPost = async (postId) => {
  const { data } = await api.get(`/posts/${postId}/comments`);
  return data;
};

export default api;
