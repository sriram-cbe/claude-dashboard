import fs from 'fs';
import path from 'path';
import { User, Post, Comment, Todo } from '@/types';

// Get the data directory path
const getDataPath = (filename: string) => {
  return path.join(process.cwd(), 'data', filename);
};

// Generic function to read JSON data
const readJsonData = <T>(filename: string): T[] => {
  try {
    const filePath = getDataPath(filename);
    const fileContent = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    return [];
  }
};

// User data functions
export const getAllUsers = (): User[] => {
  return readJsonData<User>('users.json');
};

export const getUserById = (id: number): User | null => {
  const users = getAllUsers();
  return users.find(user => user.id === id) || null;
};

// Post data functions
export const getAllPosts = (): Post[] => {
  return readJsonData<Post>('posts.json');
};

export const getPostById = (id: number): Post | null => {
  const posts = getAllPosts();
  return posts.find(post => post.id === id) || null;
};

export const getPostsByUserId = (userId: number): Post[] => {
  const posts = getAllPosts();
  return posts.filter(post => post.userId === userId);
};

// Comment data functions
export const getAllComments = (): Comment[] => {
  return readJsonData<Comment>('comments.json');
};

export const getCommentById = (id: number): Comment | null => {
  const comments = getAllComments();
  return comments.find(comment => comment.id === id) || null;
};

export const getCommentsByPostId = (postId: number): Comment[] => {
  const comments = getAllComments();
  return comments.filter(comment => comment.postId === postId);
};

// Todo data functions
export const getAllTodos = (): Todo[] => {
  return readJsonData<Todo>('todos.json');
};

export const getTodoById = (id: number): Todo | null => {
  const todos = getAllTodos();
  return todos.find(todo => todo.id === id) || null;
};

export const getTodosByUserId = (userId: number): Todo[] => {
  const todos = getAllTodos();
  return todos.filter(todo => todo.userId === userId);
};

export const getCompletedTodos = (): Todo[] => {
  const todos = getAllTodos();
  return todos.filter(todo => todo.completed);
};

export const getPendingTodos = (): Todo[] => {
  const todos = getAllTodos();
  return todos.filter(todo => !todo.completed);
};