import { NextRequest } from 'next/server';
import { getUserById } from '@/lib/data';
import { createSuccessResponse, createNotFoundResponse, createBadRequestResponse, validateId, handleApiError } from '@/lib/api-utils';

/**
 * GET /api/users/[id]
 * Returns a single user by numeric ID.
 * @param params.id - The user's numeric ID
 * @returns ApiResponse<User> | ApiError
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
    
    const user = getUserById(numericId!);
    
    if (!user) {
      return createNotFoundResponse('User', params.id);
    }
    
    return createSuccessResponse(user, `Retrieved user with id ${params.id}`);
  } catch (error) {
    return handleApiError(error);
  }
}