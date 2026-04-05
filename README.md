# Claude Dashboard API

A Next.js application providing REST API endpoints for managing users, posts, comments, and todos data.

## Features

- **TypeScript Support**: Full TypeScript implementation with proper type definitions
- **REST API Endpoints**: GET all and GET by ID endpoints for all resources
- **Error Handling**: Comprehensive error handling with proper HTTP status codes
- **Data Filtering**: Query parameters for filtering data by relationships
- **JSON Data Source**: Reads from local JSON files in the `data/` directory

## API Endpoints

### Users

- **GET /api/users** - Get all users
- **GET /api/users/[id]** - Get user by ID

### Posts

- **GET /api/posts** - Get all posts
- **GET /api/posts?userId=[id]** - Get posts by user ID
- **GET /api/posts/[id]** - Get post by ID

### Comments

- **GET /api/comments** - Get all comments
- **GET /api/comments?postId=[id]** - Get comments by post ID
- **GET /api/comments/[id]** - Get comment by ID

### Todos

- **GET /api/todos** - Get all todos
- **GET /api/todos?userId=[id]** - Get todos by user ID
- **GET /api/todos?completed=true** - Get completed todos
- **GET /api/todos?completed=false** - Get pending todos
- **GET /api/todos/[id]** - Get todo by ID

## Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "success": true,
  "data": [...],
  "message": "Retrieved X items"
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

## Data Models

### User
```typescript
interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}
```

### Post
```typescript
interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}
```

### Comment
```typescript
interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}
```

### Todo
```typescript
interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}
```

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Access the API**
   Open [http://localhost:3000](http://localhost:3000) to see the dashboard
   
   API endpoints are available at:
   - http://localhost:3000/api/users
   - http://localhost:3000/api/posts
   - http://localhost:3000/api/comments
   - http://localhost:3000/api/todos

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── users/
│   │   │   ├── route.ts
│   │   │   └── [id]/route.ts
│   │   ├── posts/
│   │   │   ├── route.ts
│   │   │   └── [id]/route.ts
│   │   ├── comments/
│   │   │   ├── route.ts
│   │   │   └── [id]/route.ts
│   │   └── todos/
│   │       ├── route.ts
│   │       └── [id]/route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── lib/
│   ├── data.ts          # Data access functions
│   └── api-utils.ts     # API utility functions
└── types/
    └── index.ts         # TypeScript type definitions
data/
├── users.json
├── posts.json
├── comments.json
└── todos.json
```

## Example Usage

### Get all users
```bash
curl http://localhost:3000/api/users
```

### Get user by ID
```bash
curl http://localhost:3000/api/users/1
```

### Get posts by user ID
```bash
curl http://localhost:3000/api/posts?userId=1
```

### Get completed todos
```bash
curl http://localhost:3000/api/todos?completed=true
```

## Future Enhancements

- Frontend dashboard for data visualization
- CRUD operations (POST, PUT, DELETE)
- Database integration
- Authentication and authorization
- Pagination and sorting
- Search functionality