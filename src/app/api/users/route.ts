import { NextRequest } from 'next/server';
import { getAllUsers } from '@/lib/data';
import { createSuccessResponse, handleApiError } from '@/lib/api-utils';

/**
 * GET /api/users
 * Returns all users.
 * @returns ApiResponse<User[]> | ApiError
 */
export async function GET(request: NextRequest) {
  try {
    const users = getAllUsers();
    return createSuccessResponse(users, `Retrieved ${users.length} users`);
  } catch (error) {
    return handleApiError(error);
  }
}