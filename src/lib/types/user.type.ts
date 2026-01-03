export interface User {
    id: string,
    email: string,
    first_name: string,
    last_name: string,
    full_name: string,
    phone: string | null,
    avatar: string | null,
    user_type: string,
    is_verified: boolean,
    is_approved: boolean,
    created_at: string,
    updated_at: string
}

export interface LoginRequest {
    email: string,
    password: string,
    remember_me?: boolean
}

export interface RegisterRequest {
    first_name: string,
    last_name: string,
    email: string,
    password: string,
    confirm_password: string,
    terms_accepted: boolean
}

export interface AuthTokens {
    access: string,
    refresh: string
}