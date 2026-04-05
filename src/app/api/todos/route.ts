import { NextRequest } from 'next/server';
import { getAllTodos } from '@/lib/data';
import { createSuccessResponse, createBadRequestResponse, handleApiError, validateId } from '@/lib/api-utils';

/**
 * GET /api/todos
 * Returns all todos, with optional filtering by userId and/or completed status.
 * @query userId    - (optional) Numeric user ID to filter todos by
 * @query completed - (optional) Boolean string ("true" | "false") to filter by completion status
 * @returns ApiResponse<Todo[]> | ApiError
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userIdParam = searchParams.get('userId');
    const completedParam = searchParams.get('completed');

    let numericUserId: number | undefined;

    if (userIdParam !== null) {
      const { isValid, numericId } = validateId(userIdParam);
      if (!isValid) {
        return createBadRequestResponse(`Invalid userId "${userIdParam}". userId must be a positive number.`);
      }
      numericUserId = numericId;
    }

    if (completedParam !== null && completedParam !== 'true' && completedParam !== 'false') {
      return createBadRequestResponse(`Invalid completed "${completedParam}". completed must be "true" or "false".`);
    }

    let todos = getAllTodos();

    if (numericUserId !== undefined) {
      todos = todos.filter(todo => todo.userId === numericUserId);
    }

    if (completedParam === 'true') {
      todos = todos.filter(todo => todo.completed);
    } else if (completedParam === 'false') {
      todos = todos.filter(todo => !todo.completed);
    }

    return createSuccessResponse(todos, `Retrieved ${todos.length} todos`);
  } catch (error) {
    return handleApiError(error);
  }
}