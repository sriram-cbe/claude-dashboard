// User types
export interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: {
    lat: string;
    lng: string;
  };
}

export interface Company {
  name: string;
  catchPhrase: string;
  bs: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
}

// Post types
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

// Comment types
export interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

// Todo types
export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

// API Response types
export interface ApiResponse<T> {
  success: true;
  data: T;
  error: null;
  message?: string;
}

export interface ApiError {
  success: false;
  data: null;
  error: string;
  message: string;
}