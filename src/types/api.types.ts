//types/api.types.ts
export interface ApiErrorShape {
  message: string;
  error?: string;
  status?: number;
}

export interface ApiResponse<T> {
  message?: string;
  data: T;
}

export interface Pagination {
  total: number;
  page: number;
  pages: number;
}