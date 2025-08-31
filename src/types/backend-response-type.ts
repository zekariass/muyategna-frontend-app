export interface ApiResponse<T> {
    success: boolean;
    statusCode: number;
    message: string;
    error: string | null;
    errors: Record<string, string> | null;
    path: string;
    data: T;
    timestamp: string;
}