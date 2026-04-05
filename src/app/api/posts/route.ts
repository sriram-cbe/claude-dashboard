import { NextRequest } from 'next/server';
import { getAllPosts, getPostsByUserId } from '@/lib/data';
import { createSuccessResponse, createBadRequestResponse, handleApiError, validateId } from '@/lib/api-utils';

/**
 * GET /api/posts
 * Returns all posts, or filters by userId if provided.
 * @query userId - (optional) Numeric user ID to filter posts by
 * @returns ApiResponse<Post[]> | ApiError
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userIdParam = searchParams.get('userId');

    if (userIdParam !== null) {
      const { isValid, numericId } = validateId(userIdParam);
      if (!isValid) {
        return createBadRequestResponse(`Invalid userId "${userIdParam}". userId must be a positive number.`);
      }
      const posts = getPostsByUserId(numericId!);
      return createSuccessResponse(posts, `Retrieved ${posts.length} posts for user ${userIdParam}`);
    }

    const posts = getAllPosts();
    return createSuccessResponse(posts, `Retrieved ${posts.length} posts`);
  } catch (error) {
    return handleApiError(error);
  }
}