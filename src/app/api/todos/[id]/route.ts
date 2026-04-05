import { NextRequest } from 'next/server';
import { getTodoById } from '@/lib/data';
import { createSuccessResponse, createNotFoundResponse, createBadRequestResponse, validateId, handleApiError } from '@/lib/api-utils';

/**
 * GET /api/todos/[id]
 * Returns a single todo by numeric ID.
 * @param params.id - The todo's numeric ID
 * @returns ApiResponse<Todo> | ApiError
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { isValid, numericId } = validateId(params.id);

    if (!isValid) {
      return createBadRequestResponse(`Invalid ID "${params.id}". ID must be a positive number.`);
    }
    
    const todo = getTodoById(numericId!);
    
    if (!todo) {
      return createNotFoundResponse('Todo', params.id);
    }
    
    return createSuccessResponse(todo, `Retrieved todo with id ${params.id}`);
  } catch (error) {
    return handleApiError(error);
  }
}