import { NextRequest } from 'next/server';
import { getAllComments, getCommentsByPostId } from '@/lib/data';
import { createSuccessResponse, createBadRequestResponse, handleApiError, validateId } from '@/lib/api-utils';

/**
 * GET /api/comments
 * Returns all comments, or filters by postId if provided.
 * @query postId - (optional) Numeric post ID to filter comments by
 * @returns ApiResponse<Comment[]> | ApiError
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const postIdParam = searchParams.get('postId');

    if (postIdParam !== null) {
      const { isValid, numericId } = validateId(postIdParam);
      if (!isValid) {
        return createBadRequestResponse(`Invalid postId "${postIdParam}". postId must be a positive number.`);
      }
      const comments = getCommentsByPostId(numericId!);
      return createSuccessResponse(comments, `Retrieved ${comments.length} comments for post ${postIdParam}`);
    }

    const comments = getAllComments();
    return createSuccessResponse(comments, `Retrieved ${comments.length} comments`);
  } catch (error) {
    return handleApiError(error);
  }
}