import { NextResponse } from 'next/server';
import { ApiResponse, ApiError } from '@/types';

// Success response helper
export function createSuccessResponse<T>(data: T, message?: string): NextResponse {
  const response: ApiResponse<T> = {
    success: true,
    data,
    error: null,
    message,
  };
  return NextResponse.json(response);
}

// Error response helper
export function createErrorResponse(message: string, status: number = 500, error?: string): NextResponse {
  const response: ApiError = {
    success: false,
    data: null,
    error: error ?? message,
    message,
  };
  return NextResponse.json(response, { status });
}

// Not found response helper
export function createNotFoundResponse(resource: string, id: string | number): NextResponse {
  return createErrorResponse(`${resource} with id ${id} not found`, 404);
}

// Bad request response helper
export function createBadRequestResponse(message: string): NextResponse {
  return createErrorResponse(message, 400);
}

// Validate ID parameter
export function validateId(id: string): { isValid: boolean; numericId?: number; error?: string } {
  const numericId = parseInt(id, 10);
  
  if (isNaN(numericId)) {
    return {
      isValid: false,
      error: 'Invalid ID format. ID must be a number.',
    };
  }
  
  if (numericId <= 0) {
    return {
      isValid: false,
      error: 'Invalid ID. ID must be a positive number.',
    };
  }
  
  return {
    isValid: true,
    numericId,
  };
}

// Handle API errors
export function handleApiError(error: unknown): NextResponse {
  console.error('API Error:', error);
  
  if (error instanceof Error) {
    return createErrorResponse('Internal server error', 500, error.message);
  }
  
  return createErrorResponse('An unexpected error occurred', 500);
}