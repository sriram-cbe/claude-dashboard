import { NextRequest } from 'next/server';
import { getCommentById } from '@/lib/data';
import { createSuccessResponse, createNotFoundResponse, createBadRequestResponse, validateId, handleApiError } from '@/lib/api-utils';

/**
 * GET /api/comments/[id]
 * Returns a single comment by numeric ID.
 * @param params.id - The comment's numeric ID
 * @returns ApiResponse<Comment> | ApiError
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
    
    const comment = getCommentById(numericId!);
    
    if (!comment) {
      return createNotFoundResponse('Comment', params.id);
    }
    
    return createSuccessResponse(comment, `Retrieved comment with id ${params.id}`);
  } catch (error) {
    return handleApiError(error);
  }
}