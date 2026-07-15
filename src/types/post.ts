export interface PostBodyParams {
  title: string;
  content: string;
  authorId: string;
}

export interface PostIdParams {
  id: string;
}

export interface PostQueryParams {
  search?: string;
  page?: number;
  limit?: number;
}

export interface PostDTO {
  title: string;
  content: string;
  authorId: string;
}