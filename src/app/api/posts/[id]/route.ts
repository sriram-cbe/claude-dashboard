import { NextRequest } from 'next/server';
import { getPostById } from '@/lib/data';
import { createSuccessResponse, createNotFoundResponse, createBadRequestResponse, validateId, handleApiError } from '@/lib/api-utils';

/**
 * GET /api/posts/[id]
 * Returns a single post by numeric ID.
 * @param params.id - The post's numeric ID
 * @returns ApiResponse<Post> | ApiError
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
    
    const post = getPostById(numericId!);
    
    if (!post) {
      return createNotFoundResponse('Post', params.id);
    }
    
    return createSuccessResponse(post, `Retrieved post with id ${params.id}`);
  } catch (error) {
    return handleApiError(error);
  }
}