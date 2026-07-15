export interface UserIdParams {
    id: string
}

export interface UserBodyParams {
    name: string,
    email: string,
}

export interface UserQueryParams {
    search?: string,
    page?: number,
    limit?: number,
}

export interface UserDTO {
    name: string,
    email: string,
}