import { User } from "../types/user.type";
import api from "../utils/apiClient";

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    first_name: string;
    last_name: string;
    phone?: string;
    user_type: 'patient' | 'doctor';
}

export interface LoginResponse {
    status: string;
    message: string;
    tokens: {
        refresh: string;
        access: string;
    };
    user: User;
}

export interface RegisterResponse {
    status: string;
    message: string;
    user: User;
}

export interface ForgotPasswordRequest {
    email: string;
}

export const login = (request: LoginRequest) => {
    return api.post<LoginResponse, LoginRequest>("/auth/login/", request);
};

export const register = (request: RegisterRequest) => {
    return api.post<RegisterResponse, RegisterRequest>("/auth/register/", request);
};

export const getUser = () => {
    return api.get<User>("/auth/profile/");
};

export const logout = () => {
    return api.post("/auth/logout/", {});
};

export const forgotPassword = (request: ForgotPasswordRequest) => {
    return api.post("/auth/forgot-password/", request);
};

export const refreshToken = (refreshToken: string) => {
    return api.post("/auth/refresh-token/", { refresh: refreshToken });
};

