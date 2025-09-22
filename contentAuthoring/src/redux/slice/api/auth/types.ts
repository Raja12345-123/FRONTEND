export interface LoginResponse {
  message: string;
  access_token: string;
  role: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LogoutResponse {
  message: string;
}
