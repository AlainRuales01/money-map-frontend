import type { AlertOptions } from "@/components/context/AlertContext";
import type { ApiError } from "@/types/api/ApiError";

const DEFAULT_ERROR_MESSAGE = 'An unexpected error occurred.';

export const getApiResponseMessageError = (error: unknown): string => {
  return (
    error && typeof error === 'object' && 'message' in error
      ? (error as ApiError).message || DEFAULT_ERROR_MESSAGE
      : DEFAULT_ERROR_MESSAGE
  );
};

export const mapApiErrorToAlert = (error: unknown): AlertOptions => {
  if (error && typeof error === 'object' && 'message' in error) {
    const apiError = error as ApiError;
    return {
      message: apiError.message || DEFAULT_ERROR_MESSAGE,
      type: 'error',
      details: Array.isArray(apiError.errors) && apiError.errors.length > 0 ? apiError.errors : undefined,
    };
  }

  return {
    message: DEFAULT_ERROR_MESSAGE,
    type: 'error',
  };
};