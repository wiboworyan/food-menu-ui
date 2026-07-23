import api from "../api/axios";
import type {
    JwtResponse,
    LoginRequest,
    RegisterRequest,
    User
} from "../types/auth";

export const authService = {

    login(data: LoginRequest) {
        return api.post<JwtResponse>("/auth/login", data);
    },

    register(data: RegisterRequest) {
        return api.post("/auth/register", data);
    },

    me() {
        return api.get<User>("/auth/me");
    }

};